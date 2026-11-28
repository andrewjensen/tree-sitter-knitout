/**
 * @file Grammar for the Knitout language for controlling knitting machines
 * @author Andrew Jensen <andrewjensen90@gmail.com>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "knitout",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
