; Comments
(line_comment) @comment
(block_comment) @comment

; Literals
(string) @string
(escape_sequence) @string.escape
(char) @string.special
(number) @number
(boolean) @constant.builtin
(null) @constant.builtin

; Keywords
[
  "let"
  "const"
  "fn"
  "return"
  "if"
  "else"
  "switch"
  "case"
  "default"
  "for"
  "while"
  "do"
  "break"
  "continue"
  "try"
  "catch"
  "finally"
  "throw"
  "struct"
  "import"
  "as"
] @keyword

; Built-in types
(builtin_type) @type.builtin

; Struct declarations
(struct_decl name: (identifier) @type)

; UPPER_CASE constants
((identifier) @constant
  (#match? @constant "^[A-Z][A-Z0-9_]{1,}$"))

; Functions & calls
(fn_decl name: (identifier) @function)
(call_expr callee: (identifier) @function)

; Built-in functions
((call_expr callee: (identifier) @function.builtin)
  (#match? @function.builtin "^(print|println|assert|readLine|readInt|readFloat|readBool|len|push|pop|has|keys|remove|str_len|str_upper|str_lower|str_trim|str_contains|str_split|math_abs|math_sqrt|math_pow|math_floor|math_ceil|to_string|to_int|to_float|json_parse|json_stringify|env_load|env_get|fs_read|fs_write|fs_append|fs_exists|http_route|http_serve)$"))

; Member access
(member_expr property: (identifier) @property)

; Operators & punctuation
[
  "+"
  "-"
  "*"
  "/"
  "%"
  "!"
  "="
  "+="
  "-="
  "*="
  "/="
  "%="
  "=="
  "!="
  "<"
  "<="
  ">"
  ">="
  "&&"
  "||"
  "->"
  "?"
  ":"
] @operator

[
  "("
  ")"
  "{"
  "}"
  "["
  "]"
] @punctuation.bracket

[
  ","
  "."
  ";"
] @punctuation.delimiter
