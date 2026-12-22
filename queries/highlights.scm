; highlights.scm — Knitout syntax highlighting.
; Standard tree-sitter highlight captures, compatible with Zed,
; Neovim (nvim-treesitter), and Helix.

; Comments
(comment) @comment

; Version header
";!knitout-" @keyword
(version_number) @number

; Header sigil
";;" @punctuation.special

; Header keywords
(carriers_header "Carriers:" @attribute)
(position_header "Position:" @attribute)
(machine_header "Machine:" @attribute)
(gauge_header "Gauge:" @attribute)
(yarn_header "Yarn-" @attribute)

; Header values
(gauge) @number
(position) @constant
(machine_name) @string.special
(yarn_type) @string.special
(color_name) @constant

; Delimiters
":" @punctuation.delimiter
"," @punctuation.delimiter
";" @punctuation.delimiter

; Operation keywords (anchored to their nodes so common words like
; "in", "out", "drop", "split" used as carrier names don't match).
(amiss_operation "amiss" @function)
(drop_operation "drop" @function)
(in_operation "in" @function)
(inhook_operation "inhook" @function)
(knit_operation "knit" @function)
(miss_operation "miss" @function)
(out_operation "out" @function)
(outhook_operation "outhook" @function)
(pause_operation) @function
(rack_operation "rack" @function)
(releasehook_operation "releasehook" @function)
(split_operation "split" @function)
(stitch_operation "stitch" @function)
(tuck_operation "tuck" @function)
(xfer_operation "xfer" @function)

; Operation operands
(direction) @operator
(needle) @constant
(carrier) @variable
(carrier_name) @variable
(float_literal) @number
