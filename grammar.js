/**
 * @file Grammar for the Knitout language for controlling knitting machines
 * @author Andrew Jensen <andrewjensen90@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const SIGIL_COMMENT_HEADER_LINE_START = ";;";

const NEWLINE = "\n";
const WHITESPACE = new RegExp("[ \t]+");

export default grammar({
  name: "knitout",

  rules: {
    program: ($) => seq($.comment_header),

    comment_header: ($) =>
      seq(
        $.knitout_version_header,
        repeat(
          choice(
            // Other headers
            $.carriers_header,
            $.position_header,
            $.machine_header,
            $.gauge_header,
          ),
        ),
      ),

    // Version
    knitout_version_header: ($) =>
      seq(";!", "knitout", "-", $.version_number, NEWLINE),
    version_number: (_) => new RegExp("[0-9]+"),

    // Carriers
    carriers_header: ($) =>
      seq(
        SIGIL_COMMENT_HEADER_LINE_START,
        "Carriers:",
        WHITESPACE,
        choice(space_separated_carriers($), complex_carriers($)),
        NEWLINE,
      ),
    carrier: ($) => new RegExp("[A-Za-z0-9]+"),

    // Position
    position_header: ($) =>
      seq(
        SIGIL_COMMENT_HEADER_LINE_START,
        "Position:",
        WHITESPACE,
        $.position,
        NEWLINE,
      ),
    position: (_) => new RegExp("[A-Za-z]+"),

    // Machine
    machine_header: ($) =>
      seq(
        SIGIL_COMMENT_HEADER_LINE_START,
        "Machine:",
        WHITESPACE,
        $.machine_name,
        NEWLINE,
      ),
    machine_name: (_) => new RegExp("[A-Za-z0-9][A-Za-z0-9 ]+"),

    // Gauge
    gauge_header: ($) =>
      seq(
        SIGIL_COMMENT_HEADER_LINE_START,
        "Gauge:",
        WHITESPACE,
        $.gauge,
        NEWLINE,
      ),
    gauge: (_) => new RegExp("[0-9]+"),
  },
});

/**
 * @param {GrammarSymbols<"carrier">} $
 */
function space_separated_carriers($) {
  return seq(
    $.carrier,
    optional(
      repeat(
        seq(
          // Some space...
          WHITESPACE,
          // Then the next carrier
          $.carrier,
        ),
      ),
    ),
  );
}

/**
 * @param {GrammarSymbols<any>} $
 */
function complex_carriers($) {
  return seq(
    $.carrier,
    repeat(
      seq(
        // A delimiter...
        choice(",", ";"),
        // Then the next carrier
        $.carrier,
      ),
    ),
  );
}
