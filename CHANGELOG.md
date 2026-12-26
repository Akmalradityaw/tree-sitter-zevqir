# Changelog

All notable changes to `tree-sitter-zevqir` are documented in this file.

## 0.1.0 - 2026-12-26

- Initial Tree-sitter grammar for Zevqir (`.zvk`), aligned with Zevqir `v2.0.0` tokens.
- Added `fn_decl`, `struct_decl`, `call_expr`, `member_expr`, comments (`//`, `/* */`), literals, escape sequences, built-in types, keywords, operators, and punctuation.
- Added generated C11 parser under `src/`.
- Added default `queries/highlights.scm`, `test/corpus/basics.txt`, `LICENSE` (MIT), and `README.md`.
