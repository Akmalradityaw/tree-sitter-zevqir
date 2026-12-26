module.exports = grammar({
  name: "zevqir",

  extras: ($) => [/\s/, $.line_comment, $.block_comment],

  word: ($) => $.identifier,

  rules: {
    source_file: ($) => repeat($._token),

    _token: ($) =>
      choice(
        $.fn_decl,
        $.struct_decl,
        $.call_expr,
        $.member_expr,
        $.keyword,
        $.builtin_type,
        $.boolean,
        $.null,
        $.number,
        $.string,
        $.char,
        $.operator,
        $.punctuation,
        $.identifier
      ),

    line_comment: ($) => token(seq("//", /[^\n]*/)),
    block_comment: ($) => token(seq("/*", /[^*]*\*+([^/*][^*]*\*+)*/, "/")),

    fn_decl: ($) => prec(2, seq("fn", field("name", $.identifier))),
    struct_decl: ($) => prec(2, seq("struct", field("name", $.identifier))),
    call_expr: ($) => prec(2, seq(field("callee", $.identifier), token.immediate("("))),
    member_expr: ($) => prec(2, seq(".", field("property", $.identifier))),

    keyword: ($) =>
      choice(
        "let",
        "const",
        "fn",
        "return",
        "if",
        "else",
        "switch",
        "case",
        "default",
        "for",
        "while",
        "do",
        "break",
        "continue",
        "try",
        "catch",
        "finally",
        "throw",
        "struct",
        "import",
        "as"
      ),

    builtin_type: ($) =>
      choice("int", "float", "double", "bool", "char", "string", "void", "array", "map", "any"),

    boolean: ($) => choice("true", "false"),
    null: ($) => "null",

    number: ($) => token(/\d+(\.\d+)?/),

    escape_sequence: ($) => token.immediate(/\\[nrt\\"'0]/),

    string: ($) =>
      seq(
        '"',
        repeat(choice(token.immediate(prec(1, /[^"\\\n]+/)), $.escape_sequence)),
        '"'
      ),

    char: ($) =>
      token(seq("'", choice(/\\[nrt\\"'0]/, /[^'\\\n]/), "'")),

    operator: ($) =>
      choice(
        "->",
        "==",
        "!=",
        "<=",
        ">=",
        "&&",
        "||",
        "+=",
        "-=",
        "*=",
        "/=",
        "%=",
        "+",
        "-",
        "*",
        "/",
        "%",
        "!",
        "=",
        "<",
        ">",
        "?",
        ":"
      ),

    punctuation: ($) => choice("(", ")", "{", "}", "[", "]", ",", ".", ";"),

    identifier: ($) => /[a-zA-Z_][a-zA-Z0-9_]*/,
  },
});
