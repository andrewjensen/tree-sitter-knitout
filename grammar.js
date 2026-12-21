/**
 * @file Grammar for the Knitout language for controlling knitting machines
 * @author Andrew Jensen <andrewjensen90@gmail.com>
 * @license MIT
 *
 * Official grammar reference: https://textiles-lab.github.io/knitout/knitout.html
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const SIGIL_COMMENT_HEADER_LINE_START = ";;";

const NEWLINE = "\n";
const WHITESPACE = new RegExp("[ \t]+");

export default grammar({
  name: "knitout",

  supertypes: ($) => [$.operation],

  extras: ($) => [],

  // Handles the trailing whitespace after a carrier name:
  //   carrierA carrierB
  // vs:
  //   carrierA ;some comment
  conflicts: ($) => [[$.carrier_set]],

  rules: {
    program: ($) =>
      seq(
        // High-level structure
        $.comment_header,
        repeat($._operation_line),
      ),

    comment_header: ($) =>
      seq(
        $.knitout_version_header,
        NEWLINE,
        repeat(
          choice(
            // Other headers
            $.carriers_header,
            $.position_header,
            $.machine_header,
            $.gauge_header,
            $.yarn_header,
          ),
        ),
      ),

    // Version
    knitout_version_header: ($) => seq(";!knitout-", $.version_number),
    version_number: (_) => new RegExp("[0-9]+"),

    // Carriers
    carriers_header: ($) =>
      seq(
        token(prec(1, SIGIL_COMMENT_HEADER_LINE_START)),
        "Carriers:",
        WHITESPACE,
        choice(space_separated_carriers($), complex_carriers($)),
        NEWLINE,
      ),
    carrier: ($) => new RegExp("[A-Za-z0-9]+"),

    // Position
    position_header: ($) =>
      seq(
        token(prec(1, SIGIL_COMMENT_HEADER_LINE_START)),
        "Position:",
        WHITESPACE,
        $.position,
        NEWLINE,
      ),
    position: (_) => new RegExp("[A-Za-z]+"),

    // Machine
    machine_header: ($) =>
      seq(
        token(prec(1, SIGIL_COMMENT_HEADER_LINE_START)),
        "Machine:",
        WHITESPACE,
        $.machine_name,
        NEWLINE,
      ),
    machine_name: (_) => new RegExp("[A-Za-z0-9][A-Za-z0-9 ]+"),

    // Gauge
    gauge_header: ($) =>
      seq(
        token(prec(1, SIGIL_COMMENT_HEADER_LINE_START)),
        "Gauge:",
        WHITESPACE,
        $.gauge,
        NEWLINE,
      ),
    gauge: (_) => new RegExp("[0-9]+"),

    // Yarn
    yarn_header: ($) =>
      seq(
        token(prec(1, SIGIL_COMMENT_HEADER_LINE_START)),
        "Yarn-",
        $.carrier_name,
        ":",
        WHITESPACE,
        $.yarn_type,
        WHITESPACE,
        $.color_name,
        NEWLINE,
      ),

    // Operations
    _operation_line: ($) =>
      seq(
        optional($.operation),
        optional(WHITESPACE),
        optional($.comment),
        NEWLINE,
      ),
    operation: ($) =>
      choice(
        // Full list of all operations
        $.amiss_operation,
        $.drop_operation,
        $.in_operation,
        $.inhook_operation,
        $.knit_operation,
        $.miss_operation,
        $.out_operation,
        $.outhook_operation,
        $.pause_operation,
        $.rack_operation,
        $.releasehook_operation,
        $.split_operation,
        $.stitch_operation,
        $.tuck_operation,
        $.xfer_operation,
      ),
    amiss_operation: ($) => seq("amiss", WHITESPACE, $.needle),
    drop_operation: ($) => seq("drop", WHITESPACE, $.needle),
    in_operation: ($) => seq("in", WHITESPACE, $.carrier_set),
    inhook_operation: ($) => seq("inhook", WHITESPACE, $.carrier_set),
    knit_operation: ($) =>
      seq(
        "knit",
        WHITESPACE,
        $.direction,
        WHITESPACE,
        $.needle,
        WHITESPACE,
        $.carrier_set,
      ),
    miss_operation: ($) =>
      seq(
        "miss",
        WHITESPACE,
        $.direction,
        WHITESPACE,
        $.needle,
        WHITESPACE,
        $.carrier_set,
      ),
    out_operation: ($) => seq("out", WHITESPACE, $.carrier_set),
    outhook_operation: ($) => seq("outhook", WHITESPACE, $.carrier_set),
    pause_operation: (_) => "pause",
    rack_operation: ($) => seq("rack", WHITESPACE, $.float_literal),
    releasehook_operation: ($) => seq("releasehook", WHITESPACE, $.carrier_set),
    split_operation: ($) =>
      seq(
        "split",
        WHITESPACE,
        $.direction,
        WHITESPACE,
        $.needle,
        WHITESPACE,
        $.needle,
        WHITESPACE,
        $.carrier_set,
      ),
    stitch_operation: ($) =>
      seq("stitch", WHITESPACE, $.float_literal, WHITESPACE, $.float_literal),
    tuck_operation: ($) =>
      seq(
        "tuck",
        WHITESPACE,
        $.direction,
        WHITESPACE,
        $.needle,
        WHITESPACE,
        $.carrier_set,
      ),
    xfer_operation: ($) =>
      seq("xfer", WHITESPACE, $.needle, WHITESPACE, $.needle),

    // Abstract types used by operations

    direction: (_) => new RegExp("[+-]"),

    needle: (_) => new RegExp("(f|b|fs)?-?[0-9]+"),

    carrier_set: ($) =>
      seq($.carrier_name, repeat(seq(WHITESPACE, $.carrier_name))),
    carrier_name: (_) => new RegExp("[^,;: \\n]+"),

    float_literal: (_) => new RegExp("-?[0-9]+(\\.[0-9]+)?"),

    yarn_type: (_) => new RegExp("[-\\w]+"),

    color_name: (_) => new RegExp("\\w+"),

    // Comments
    comment: (_) => token(seq(";", new RegExp("[^\\n]*"))),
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
