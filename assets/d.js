/*! DeskMate 0.4.0-rc.48
MIT License

Copyright (c) 2026 PastelPaw

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(function () {
  // A file that carries this script inside names the released copy in data-src, so phones can still fetch the hand font.
  var SRC = document.currentScript && (document.currentScript.src || document.currentScript.dataset.src);
  var CSS = "/* Gaegu digits, Copyright 2018 The Gaegu Project Authors, SIL Open Font License 1.1 (number-OFL.txt) */\n@font-face{font-family:\"DM Number\";font-weight:700;src:url(data:font/woff2;base64,d09GMgABAAAAAAd8AA0AAAAADCAAAAcsAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGxAcMAZgADQRCAqPOIwQATYCJAMsCxgABCAFg04HIBt/CSMDwcYBIQFPKf4iIZ4Ke3mQkPIM89WtyHX3ewNKyffzeNr7SR1XzGD1hk5dtx00+WAiAA6d2mmVVjBO8rUUUtdvy+zVrAcSBpsvdJHWyjR+A1Zedgap3aUFBAlPN+4e8v+71/SPJfY/xrpHMBjwiLyZ1Jt3Qn1SGvViOaGY5vg2Km1oK9CuoO9TnCk87NZ2zoy5vAgIAGRAAg0AAIBmvuAPeKrV5gBldUljFZjrS7o0ag10AbhR//9DmAD3xPaAEHDWqwOyRC7CD0MlBhCJ4F2ZGVk8LIBAiMJ+/Gd/Yb/gU04PcmBUiYfLCThASYyUIwBeCATiqE5lAqH2/2IVUgGlMMMwAULdZwCwI5QaQk4QaWGAPMV8DgdMrwpz2FrlBTFxvowykjOcX+J3W5vyro+64/46YfejHOyNWPPj27pHqFRS6txQG2Sr+7dZm7+A+9sFKgIbIBwI4VOtUqWaFyOfdjTLIXyILO7VOJKVfEOkOyOhhdzzubUuJdRIqcnJs1xAukeg+m5PQRHHWuZxtbb+eJfVn5TBPYyFUFA/ZXSTZlnN4JuY25rKbiR7e09Gq6Ot5BMGqM96yEi8TxutLoXUIvpKHCMigd06OvgFVhQEapDYNnDPBf3NZfANdXcrn7NXXagvhh6Fez09Yc6SeS/K+vq5HYis7ZRusjiMNQlU42a9VSJ4hFKlRD57eJehmna5DNy86R+wuo8HNXjjeOjWlpTcL+XgSR5pDyWhZaCH6vsyIe0StJqC5zmgpZAQ/EMuSAXda1bPiVE7VISbN6bnl8/3/n6g34q7qAsjOwTv4L9dNDw5qJkJQNF3Cn3lHmanelmBa6umbaT/rSu+EmCcdfaiQ+7Wlo5VtE8UHO+VccDxapy5GqvnBCoKVtfiY9tzoogd30yGyg3mhF83rpvgm2nvtw1tURcWBnJ5zT1Pag/TFsLk6u7JoD9pBm6WHTMTN9tU4t/5ApzmZzsJjVYahjns6suArSbb13cJv4Sb14UQqGCWxdQBAne8Gn7w6NUtBB9WqMWekQObqqfJ0cFe2t2u1aG+QxT/7wMJ6yYf3Nun/n/FSKyf6nG8Ur2DrcbmAeG+rVpP/TriA+EeoeKat+952Fvd5/Mw1jj42C4PgkiY4Zoc4DwOtB8E0rGTxoppr1onjpRKZPg4noi4tFrNfOkcwmAKQq+UazU+jDgmLkYk0Nf0SVmkVD6F+eqkSSKBTnxAIvkgJVqaRBvE4gwyTcWVFMxtETcgPPjQ129Fc1ycXchrq/s3jzhtdFCK2yqZcNj5LYludn7x/JXqhBardc82uSyNypvp/AzjgKedlQaoFT/qn6j5o3XeppHnazpwTzvNGE76EC6+vGZfZIBrh0sHq1qSsF8roZ/a3iRFnj9GewUyQ1PW6VZ6qybIxTe8m88xMeSv6td9EruqCuBzf7YNlk2mdJup9ir3YOyuG7gBToRIdrrQk7R4elrs9v4zOG8XNN1jkz6wo7NI0gUlLhARgx4a7UKbBEnVVRqR2cmAzdAGCgLJDi5juhTRjIbBGdpgktHOJWlOWuhjb0vs26prHuSudFOwYZ8nNyT6ncvyN+gqdfUskUqIylowpAT3Jup6NyG/h5zmLoPzOBYyGYel7p6wMG+CtFIqtQfOs6nTikzhWbwJxt2WhYTaiz5/47SasbokH4kt7Wlcu1RbYhixbsPVHrRQ9zDgd5n/qqA5O/1uq4kTu3vllz46NTZfMy0bOJUT5yd25ZeHTGKhSw+2MPyKb/1thcpfTXd8c8mp1fid/Wub87zzZMfBvA7tky52FEi+SnS1nPxS9UVO3VUjlCV2YER0oMQ8f7gxAg4MmX0ov7VfklkP/ZGsNpE5PqrZ35p2fJinYv0SqpPkF5NK7ur14i7G3T6/3owzd6SG0uTyts8Y1z+bnh5Ty2jlujD/loc7GjyWGSVKg8Kqh0xRDA1zLKrsHoqUzHaOvsV+cb3bCTngcKLHjfuzBxzQFjTRwoZ/1UhCus8tP9yOks28tVX5aquHXhWRYRWn2Q15fsa+8rMX9gu5iyzr2dEKAACAAAABDNsgFbVjYr9KDDgPALDvWOIQAIDnHzebwPP/RAzHGgCBCDDKwTOFEXmsD0ofuyDSvwKYAKxoAExC18CK7oEv+gyxaBe0QJvItwY80cvaebBijYBWDxuATriUbnsD7hZIrbwkE6IQD3lfp29BKOoAKU0denaqqaruwkMwBEIQRBIcvKjQzUoi3aqulaCTELUsl0mQlIYuudGkubMMNRGCobWpMR8KoqJSdy/RstIkoj6CMhaNpCvKNboyolx04i4dUFXoDFuklttBcFT9ua0a4ctFVaAzcJOgFgT+gfiATjee6pIu6YbEoJ5qpfXp6O6oziitGq8l5TO6SzQ41V3QQSHAq3Uum0p0QEL27wjqI2pyrn5VAORabcI8Dm6sf694AAA=) format(\"woff2\")}\n/* One data layout, two treatments. The theme family owns the look, not the document kind.\n   Families: hand = paper, dot-grid, tablet (hand drawn). plain = clipboard, dashboard, corporate (printed).\n   Every graphic element that differs by family is a pair: one --dm-* name, one value in each family block below.\n   Drawing rules use only the name, so a look changes in one place. Things that belong to one theme (surface,\n   paper shape, tape, bezel, clip) stay with that theme. Memo has no theme and takes the hand values.\n   The list of names with where they are used: references/pairs.md. tests/check_pairs.py fails when a name has one side only.\n   This file holds custom properties only, so the chat renderer loads it outside its scope where memos can read it. */\n.theme-paper,.theme-dot-grid,.theme-tablet,.dm.memo{\n --dm-pair:hand;\n /* No generic cursive at the end: iOS maps it to a calligraphic face for Latin and digits only. DM Hand is\n    embedded in HTML files (handfont.py) and loaded on demand in chat (assets/hand.css), so phones show a hand font too. */\n --dm-font:\"휴먼편지체\",\"DM Hand\",\"Segoe Print\",\"Comic Sans MS\",\"Apple SD Gothic Neo\",sans-serif;\n --dm-text-font:22px/32px var(--dm-font);--dm-title-font:700 39px/48px var(--dm-font);\n /* DM Hand draws 01 like the Korean syllable 이, so a section number has digits of its own (assets/number.css). */\n --dm-number-font:700 1em \"휴먼편지체\",\"DM Number\",sans-serif;\n --dm-title-mark:linear-gradient(transparent 72%,var(--yellow) 72% 89%,transparent 89%);\n --dm-brand-font:bold 26px 'Ink Free',var(--dm-font);--dm-brand-tilt:rotate(-5deg);--dm-header-rule:none;--dm-header-pad:0;\n --dm-underline:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 12' preserveAspectRatio='none'%3E%3Cpath fill='%23e44949' d='M0 6Q1 2 6 4C55 6 75 7 113 5S185 4 200 6L200 8Q150 7 103 10T1 10Z'/%3E%3C/svg%3E\") bottom/100% 6px no-repeat;--dm-underline-pad:3px;--dm-underline-line:none;\n --dm-table:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22%20viewBox%3D%220%200%20600%2040%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M2%2039%20Q0%2016%202%201%20M598%201%20Q600%2014%20598%2039%22%20fill%3D%22none%22%20stroke%3D%22%23455875%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20vector-effect%3D%22non-scaling-stroke%22/%3E%3C/svg%3E\") center/100% 100% no-repeat;\n --dm-row:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20600%2040%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M2%2038%20Q95%2036%20215%2038%20T416%2037%20L598%2038%22%20fill%3D%22none%22%20stroke%3D%22%238796a5%22%20stroke-width%3D%221%22%20stroke-linecap%3D%22round%22%20vector-effect%3D%22non-scaling-stroke%22/%3E%3C/svg%3E\") center bottom/100% 40px no-repeat;\n --dm-head-row:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22%20viewBox%3D%220%200%20600%208%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M2%204%20Q150%202%20305%202%20T598%203%22%20fill%3D%22none%22%20stroke%3D%22%23455875%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20vector-effect%3D%22non-scaling-stroke%22/%3E%3C/svg%3E\") top/100% 8px no-repeat,url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20600%2040%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M2%2037%20Q137%2039%20227%2037%20T420%2037%20L598%2036%22%20fill%3D%22none%22%20stroke%3D%22%232868a4%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20vector-effect%3D%22non-scaling-stroke%22/%3E%3C/svg%3E\") center bottom/100% 40px no-repeat,url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20600%2040%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M5%206%20Q80%203%20155%206%20T334%205%20L597%204%20599%2032%20Q470%2037%20342%2034%20T2%2035Z%22%20fill%3D%22%23ace6d7%22%20stroke%3D%22none%22%20stroke-width%3D%220%22%20stroke-linecap%3D%22round%22%20vector-effect%3D%22non-scaling-stroke%22/%3E%3C/svg%3E\") center/100% 100% no-repeat;\n --dm-cell-edge:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20600%2040%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M270%200%20Q410%2020%20290%2040%22%20fill%3D%22none%22%20stroke%3D%22%23455875%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20vector-effect%3D%22non-scaling-stroke%22/%3E%3C/svg%3E\") right/6px 100% no-repeat;\n --dm-more:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22%20viewBox%3D%220%200%2044%2044%22%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%232457a4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M29%206C17%202%205%2010%205%2023c0%2011%209%2017%2019%2016%2010-1%2016-9%2015-19C38%2011%2030%204%2019%206%22%20fill%3D%22%23fffdf0%22%20stroke-width%3D%222.2%22/%3E%3Cpath%20d%3D%22M13%2023c5-1%2011-1%2017-1M24%2015c2%203%204%205%207%207-3%202-6%205-8%208%22%20stroke-width%3D%222.6%22/%3E%3C/g%3E%3C/svg%3E\");\n --dm-stick:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22%20viewBox%3D%220%200%206%2040%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M3%200%20Q1%2020%203%2040%22%20fill%3D%22none%22%20stroke%3D%22%23455875%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20vector-effect%3D%22non-scaling-stroke%22/%3E%3C/svg%3E\") left/6px 100% no-repeat;--dm-stick-fill:var(--paper);--dm-head-fill:transparent;--dm-cell-rule:none;--dm-cell-font:20px/26px var(--dm-font);--dm-cell-bold:bold;\n --dm-viz-size:.92em;--dm-edge:url(#dmPaperInk);--dm-rule:url(#dmPairRule);--dm-card:6% 4% 7% 3% / 9% 6% 8% 5%;\n --dm-flow-map:block;--dm-flow-list:none;--dm-flow-pen:inline;--dm-flow-rule:none;--dm-flow-step:#dce9fb;--dm-flow-ask:#fff1a0;--dm-flow-end:#cfede7;--dm-flow-size:17px;\n --dm-sign-circle:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M17%203C7%200%201%209%203%2016S17%2024%2021%2014Q24%206%2014%203%22%20fill%3D%22none%22%20stroke%3D%22%23315caa%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E\");--dm-sign-triangle:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M12%203%20Q8%209%202%2021%20Q11%2020%2022%2021%20Q18%2013%2012%203%20L11%205%22%20fill%3D%22none%22%20stroke%3D%22%23b67a1d%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E\");--dm-sign-cross:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M4%204%20Q10%2012%2020%2020%20M20%203%20Q12%2011%204%2021%22%20fill%3D%22none%22%20stroke%3D%22%23c44342%22%20stroke-width%3D%222.8%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E\");--dm-tree-leaf:#fff1a0;--dm-tree-bend:12px;\n --dm-button-edge:1.6px solid currentColor;--dm-button-radius:255px 15px 225px 15px/15px 225px 15px 255px;--dm-button-radius-alt:15px 225px 15px 255px/255px 15px 225px 15px;\n --dm-button-fill:transparent;--dm-button-hover:#fdf8a2;--dm-button-font:600 17px var(--dm-font);\n}\n.theme-clipboard,.theme-dashboard,.theme-corporate{\n --dm-pair:plain;\n --dm-font:\"Malgun Gothic\",sans-serif;\n --dm-text-font:16px/1.7 'Malgun Gothic',sans-serif;--dm-title-font:700 39px/48px var(--dm-font);\n --dm-number-font:700 1em var(--dm-font);--dm-title-mark:none;\n --dm-brand-font:700 16px Arial;--dm-brand-tilt:none;--dm-header-rule:2px solid #193553;--dm-header-pad:12px;\n --dm-underline:none;--dm-underline-pad:0;--dm-underline-line:underline solid #28547d 2px;\n --dm-table:white;--dm-row:none;--dm-head-row:none;--dm-cell-edge:none;\n --dm-more:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http://www.w3.org/2000/svg%22%20viewBox%3D%220%200%2044%2044%22%3E%3Ccircle%20cx%3D%2222%22%20cy%3D%2222%22%20r%3D%2216%22%20fill%3D%22%23fff%22%20stroke%3D%22%23c5d2df%22/%3E%3Cpath%20d%3D%22M19%2015l7%207-7%207%22%20fill%3D%22none%22%20stroke%3D%22%23193553%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E\");\n --dm-stick:none;--dm-stick-fill:white;--dm-head-fill:#eaf2f8;--dm-cell-rule:1px solid #dce5ee;--dm-cell-font:14px/1.5 'Malgun Gothic',sans-serif;--dm-cell-bold:normal;\n --dm-viz-size:14px;--dm-edge:none;--dm-rule:none;--dm-card:6px;\n --dm-flow-map:none;--dm-flow-list:grid;--dm-flow-pen:none;--dm-flow-rule:inline;--dm-flow-step:#eef5fc;--dm-flow-ask:white;--dm-flow-end:#e1f3f0;--dm-flow-size:14.5px;\n --dm-sign-circle:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='2 2 20 20'%3E%3Cpath d='M12 4a8 8 0 1 0 .01 0Z' fill='none' stroke='%2327599e' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");--dm-sign-triangle:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='2 2 20 20'%3E%3Cpath d='M12 4L21 20H3Z' fill='none' stroke='%23a75f17' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");--dm-sign-cross:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='2 2 20 20'%3E%3Cpath d='M5 5L19 19M19 5L5 19' fill='none' stroke='%23b64347' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");--dm-tree-leaf:#f4f6f8;--dm-tree-bend:5px;\n --dm-button-edge:1px solid color-mix(in srgb,currentColor 22%,transparent);--dm-button-radius:24px;--dm-button-radius-alt:24px;\n --dm-button-fill:#fff8;--dm-button-hover:#fff;--dm-button-font:600 14px system-ui;\n}\n/* Mark values read the mark's own --wash (set per colour and by preferences), so they are declared on the mark. */\n:is(.theme-paper,.theme-dot-grid,.theme-tablet) mark,.dm.memo mark{\n --dm-mark:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 30' preserveAspectRatio='none'%3E%3Cpath fill='%23fdf8a2' d='M0 3Q18 0 36 2T73 2T111 2T149 2T199 2L200 24 198 28Q170 26 148 28T108 27T69 28T33 27L1 28Z'/%3E%3C/svg%3E\") center/100% 100% no-repeat;--dm-mark-pad:0;\n --dm-mark-tint:linear-gradient(178deg,transparent 5%,var(--wash,#fdf8a2) 5% 45%,var(--overlap,#f7ef88) 45% 56%,var(--wash,#fdf8a2) 56% 95%,transparent 95%);\n --dm-mark-mint:#adeddc;--dm-mark-blue:#cee4f5;--dm-mark-pink:#f8d5dc;\n}\n:is(.theme-clipboard,.theme-dashboard,.theme-corporate) mark{\n --dm-mark:var(--wash,#fff1ad);--dm-mark-pad:0 .08em;--dm-mark-tint:var(--wash,#fff1ad);\n --dm-mark-mint:#d5eee5;--dm-mark-blue:#dceafa;--dm-mark-pink:#fbe0df;\n}\n/* Narrow screens change sizes only. */\n@media(max-width:690px){.theme-clipboard,.theme-dashboard,.theme-corporate{--dm-title-font:700 24px/1.45 var(--dm-font)}}\n@media(max-width:620px){.theme-paper,.theme-dot-grid,.theme-tablet,.dm.memo{--dm-title-font:700 26px/34px var(--dm-font);--dm-text-font:19px/29px var(--dm-font);--dm-cell-font:17px/22px var(--dm-font)}}\n\n@scope (.dm.document){\n\n:where(:scope > .dm-skin){--ink:#29333e;--sub:#506074;--pen:#28569d;--red:#da4748;--teal:#10675f;--yellow:#fdf8a2;--blue:#cee4f5;--mint:#adeddc;--pink:#f8d5dc;--paper:#fff;--surface:#eaeae7;--line:#d9e6f1}\n*{box-sizing:border-box}\n:scope > .dm-skin{background:var(--surface);color:var(--ink);font:17px/32px \"Malgun Gothic\",system-ui,sans-serif;margin:0;word-break:keep-all;overflow-wrap:anywhere}\nnav,footer,.paper{max-width:860px;margin:auto}\nnav,footer,header,.row{display:flex;align-items:center;justify-content:space-between;gap:8px}\nnav,footer{padding:16px 0;flex-wrap:wrap}\nbutton,a{border:none;background:transparent;color:inherit;font:600 14px system-ui;cursor:pointer;padding:9px 14px;border-radius:24px;text-decoration:none}\nbutton:hover,a:hover{background:#0001}\n[aria-pressed=true]{background:#21374e!important;color:white}\nnav div{display:flex;gap:2px}\nnav div+div{background:#fff9;border-radius:24px;padding:3px}\n.paper{padding:36px 58px 42px 76px;background:var(--paper);box-shadow:0 14px 40px #1f334413,0 1px 3px #11253a15;position:relative;isolation:isolate}\nheader,.row{font:700 12px 'Segoe UI',sans-serif;letter-spacing:2px;color:var(--sub)}\nheader{height:32px;border-bottom:var(--dm-header-rule);padding-bottom:var(--dm-header-pad)}\nheader b{font:var(--dm-brand-font);letter-spacing:-1px;transform:var(--dm-brand-tilt);color:var(--ink)}\nh1{text-wrap:balance;letter-spacing:-.055em;font-size:35px;line-height:48px;margin:22px 0 14px}\np{margin:0}\nh2{font:700 21px/32px 'Malgun Gothic',sans-serif;letter-spacing:-.04em;margin:23px 0 8px;color:var(--teal)}\nfigure{display:grid;grid-template-columns:repeat(3,1fr);margin:22px 0;gap:20px}\nfigure div{text-align:center;position:relative;font:bold 22px/28px var(--dm-font)}\nsvg{display:block;margin:auto;fill:none;stroke:var(--ink);stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round;width:100px;height:72px}\nsvg.arr{position:absolute;width:46%;height:30px;left:82%;top:26%;stroke:var(--pen)}\nsmall{display:block;color:var(--sub);font:14px/24px \"Malgun Gothic\",sans-serif}\n.hint{font:bold 23px/32px var(--dm-font);color:var(--pen);transform:rotate(-1deg);margin:22px 0 8px}\n.hint em{color:var(--red);font-style:normal}\nsection{margin:0}\nol{list-style:none;display:flex;margin:12px 0 18px;padding:0;position:relative}\nol:before{content:'';position:absolute;top:8px;left:6px;right:32%;border-top:2px dashed var(--sub)}\nli{position:relative;flex:1;padding-right:12px;font-size:16px;line-height:26px}\nli:before{content:'';display:block;background:var(--mint);border:2px solid var(--ink);border-radius:50%;width:12px;height:12px;margin-bottom:6px}\nli:nth-child(2):before{background:var(--pink)}\ntime{display:block;font:bold 21px/30px 'Ink Free',var(--dm-font);color:var(--pen)}\nli:nth-child(2) time{color:var(--red)}\ntable{border-collapse:collapse;width:100%;font-size:16px;line-height:26px;margin:10px 0}\ntd,th{padding:5px 11px;text-align:left}\n@media(max-width:520px){table :is(th,td):first-child:nth-last-child(2){width:34%;word-break:keep-all}}\n.row{margin-top:24px}\n.row:before{content:'';flex:1;border-top:1px solid var(--sub);opacity:.35}\n.row span{color:var(--pen)}\nfooter{justify-content:flex-end}\nfooter>*{border:1px solid #a2b2b9}\npre{max-width:860px;margin:0 auto 30px;background:var(--paper);padding:18px;white-space:pre-wrap;font-size:14px}\n:scope > .dm-skin {padding-inline:14px; background:var(--surface)}\nnav{margin-bottom:12px}\nnav label{font:600 14px system-ui;cursor:pointer}\ninput {accent-color:#166a73;vertical-align:middle;width:16px;height:16px}\n.sheet {max-width:860px;margin:auto;position:relative}\n.paper {font:var(--dm-text-font);padding:32px 54px 32px 62px}\nh1 span{color:#172c43;background:var(--dm-title-mark);box-decoration-break:clone;-webkit-box-decoration-break:clone}\nh1 {font:var(--dm-title-font);letter-spacing:-.03em;text-wrap:balance}\nh2 {color:#09665e;font:700 26px/32px var(--dm-font)}\nli{font:20px/26px var(--dm-font)}\nol:before {right:32%}\nfigure[hidden]{display:none}\nfigure div{font-size:23px}\nfigure small{font:18px/22px var(--dm-font)}\n.hint {font-size:22px}\n.theme-paper {--paper:#fffdf2;--surface:#e3dfd6}\n.theme-paper .sheet {filter:drop-shadow(0 9px 10px #4f3c2920) drop-shadow(0 2px 1px #3f37261a)}\n.theme-paper .paper{padding-left:68px;border-radius:3px;clip-path:polygon(2px 0,100% 0,100% 100%,2px 100%,1px 90%,3px 84%,1px 77%,3px 63%,1px 50%,3px 42%,1px 27%,3px 15%)}\n.theme-paper .sheet:after{content:\"\";position:absolute;top:-9px;right:14%;width:117px;height:30px;transform:rotate(4deg);background:linear-gradient(95deg,#ebac8d88,#f3c29eab,#ebac8d88);clip-path:polygon(0 0,100% 0,98% 19%,100% 42%,98% 65%,100% 100%,0 100%,2% 78%,0 63%,2% 31%)}\n.theme-paper figure div:first-child{transform:rotate(-2deg)}\n.theme-paper figure div:last-child{transform:rotate(2deg)}\n.theme-paper .hint{color:#ad3e34}\n.theme-paper header b{transform:rotate(-4deg)}\n.theme-dot-grid{--surface:#e2e9ea;--paper:#feffff;--line:#ccdce3}\n.theme-dot-grid .paper{border-radius:3px}\n.theme-dot-grid figure{gap:48px}\n.theme-dot-grid figure div{border:2px solid #37546c;border-radius:5% 8% 4% 6%;background:#e4f5ef;padding:6px 0;transform:rotate(-.8deg)}\n.theme-dot-grid figure div:nth-child(2){background:#fff1c8;transform:rotate(1deg)}\n.theme-dot-grid figure div:last-child{background:#ede6fd}\n.theme-dot-grid .arr{width:40px;left:calc(100% + 5px);top:40%}\n.theme-dot-grid .hint{background:#fff1aa;padding:5px 12px;width:fit-content;box-shadow:1px 2px 4px #30251225}\n.theme-dot-grid table{background-color:#ffffffae}\n.theme-tablet{--surface:#dbe0e9;--paper:#fefeff}\n.theme-tablet .sheet{margin:32px 18px 0;padding:clamp(11px,1.6vw,18px);border:1px solid #777d85;border-radius:43px;background:#101114;box-shadow:inset 0 0 0 1px #a6abb2,inset 0 0 0 3px #2c3035,0 2px 0 #525860,0 12px 24px #17202e38}\n.theme-tablet .sheet:before{content:\"\";position:absolute;top:5px;left:50%;width:6px;height:6px;border-radius:50%;background:radial-gradient(circle at 62% 35%,#6b87aa 5%,#1b263d 25%,black 65%);box-shadow:0 0 0 1px #363940,16px 0 0 -3px #384052}\n.theme-tablet .sheet:after{content:\"\";position:absolute;right:-2px;top:95px;background:linear-gradient(90deg,#555b65,#ccd2df,#656977);width:2px;height:51px;box-shadow:0 62px 0 #767e8b;border-radius:3px}\n.theme-tablet .paper{padding:24px 42px 35px;border-radius:24px;box-shadow:inset 0 1px 4px #19244633}\n.theme-dot-grid .paper,.theme-tablet .paper{background:radial-gradient(#b6bee069 .85px,transparent 1px) 0 0/19px 19px,var(--paper)}\n.theme-tablet .paper:after{content:\"\";position:absolute;bottom:10px;left:40%;width:20%;height:4px;border-radius:5px;background:var(--ink)}\n.theme-tablet header:after{content:\"\";width:12px;height:12px;border-radius:50%;background:var(--ink);box-shadow:20px 0 var(--pink),40px 0 var(--yellow),60px 0 #62c6bc,80px 0 #ae9be9;margin-right:80px}\n\n@media(max-width:620px){\n:scope > .dm-skin{padding-inline:9px}\nnav{justify-content:center;padding:10px 0;gap:6px}\nbutton,a,nav label{font-size:12px;padding:7px 8px}\n.paper,.theme-tablet .paper{padding:19px 16px 25px}\n.theme-paper .paper{padding-left:34px}\n.theme-paper .sheet:after{width:74px;height:19px}\n.theme-tablet .sheet{border-radius:29px}\n.theme-tablet .paper{border-radius:17px}\n.theme-tablet header:after{display:none}\n.theme-tablet .sheet:before{width:6px;height:6px;top:5px}\nh2{font-size:22px}\n.hint{font-size:19px}\nfigure,.theme-dot-grid figure{gap:23px}\nfigure div{font-size:18px}\nfigure small{font-size:15px;line-height:18px}\nsvg{width:64px;height:52px}\nsvg.arr,.theme-dot-grid .arr{width:21px;left:calc(100% + 1px);top:22%;stroke-width:5px}\nol{display:block}\nol:before{top:6px;bottom:19px;left:6px;right:auto;border-left:2px dashed var(--sub)}\nli{padding:0 0 12px 32px;font-size:18px}\nli:before{position:absolute;left:-1px;top:6px}\ntd,th{padding:6px}\n.row,header{font-size:10px}}\n\narticle{margin:0 auto 28px;max-width:860px}\nnav div{background:#ffffff94;border-radius:24px;padding:3px}\nnav{gap:4px}\npre{background:var(--paper);padding:18px;border-radius:6px}\n.paper{counter-reset:section}\nh2{counter-increment:section}\nh2:before{content:counter(section,decimal-leading-zero);font:var(--dm-number-font);display:inline-block;color:#2457a4;letter-spacing:0;margin-right:12px}\nh3,h4{font:700 1em/1.4 var(--dm-font);margin:14px 0 5px 14px;break-after:avoid;display:flex;align-items:baseline;gap:10px}\nh4{font-size:.92em;margin-left:26px}\n.index{color:var(--pen);font:700 .91em 'Segoe Print',sans-serif;white-space:nowrap}\nh4 .index{color:var(--sub)}\np+p{margin-top:6px}\nfigure div{min-width:0}\nfigure svg{max-width:100%}\n.plain-flow{display:none}\n.no-picture figure{display:none}\n.no-picture .plain-flow{display:block;text-align:center;color:var(--teal);margin:10px auto}\ntr,figure,ol,.hint,header{break-inside:avoid}\nh1,h2,header{break-after:avoid}\np{orphans:2;widows:2;text-wrap:pretty}\nli,.hint{text-wrap:pretty}\n.ordinal{white-space:nowrap}\nth{color:#125f61}\ntd,th{vertical-align:top}\ntd strong{color:var(--teal)}\n@media(max-width:620px){\n nav label{padding:4px}\n nav button,footer button,footer a{padding:8px}\n h1{letter-spacing:-.04em}\n .theme-paper .paper{padding-right:12px}\n .theme-dot-grid figure div{padding:5px 1px}\n figure div{font-size:16px}\n h2{line-height:1.35}\n td,th{padding:5px}\n}\n@media print{\n nav,footer,pre,.theme-tablet .sheet:before,.theme-tablet .sheet:after,.theme-paper .sheet:after,.theme-paper .paper:before,.theme-tablet .paper:after{display:none}\n :scope > .dm-skin{padding:0;background:white!important;print-color-adjust:exact}\n article{margin:0;break-before:page}\n article:first-of-type{break-before:auto}\n :scope > .dm-skin article .sheet{box-shadow:none;filter:none;border:none;padding:0;margin:0;background:none;zoom:.84}\n :scope > .dm-skin article .paper{mask:none;box-shadow:none;padding:30px 44px;background:white;border-radius:0}\n}\n\n}\n@scope (.dm.document, .dm.memo){\n/* Text marks and tables, shared by documents and memos. Every family look comes from a pair name in assets/pairs.css. */\nmark,u{background:transparent;color:inherit;box-decoration-break:clone;-webkit-box-decoration-break:clone;text-decoration:none}\nmark{font-weight:bold;padding:var(--dm-mark-pad);background:var(--dm-mark)}\nmark.mint{--wash:var(--dm-mark-mint);--overlap:#92e1ce}\nmark.blue{--wash:var(--dm-mark-blue);--overlap:#bbd8ed}\nmark.pink{--wash:var(--dm-mark-pink);--overlap:#efc3ce}\nmark.mint,mark.blue,mark.pink,mark:has(u),.theme-tablet mark{background:var(--dm-mark-tint)}\nu{padding-bottom:var(--dm-underline-pad);background:var(--dm-underline);text-decoration:var(--dm-underline-line);text-underline-offset:.19em;text-decoration-skip-ink:none}\ntable{background:var(--dm-table)}\ntr{background:var(--dm-row)}\ntr:first-child{background:var(--dm-head-row)}\ntd,th{font:var(--dm-cell-font);border-bottom:var(--dm-cell-rule)}\n:is(td,th):not(:last-child){background:var(--dm-cell-edge)}\nth:not(.slot){background-color:var(--dm-head-fill)}\nth,td:first-child{font-weight:var(--dm-cell-bold)}\n/* List items and links, shared by memo, notes and report. */\np.item{display:flex;gap:.5em;padding-left:calc(var(--depth,0)*1.4em)}\np.item>.marker{flex:none;min-width:.8em;color:var(--pen,currentColor);white-space:nowrap}\np.item>:last-child{flex:1;min-width:0}\n:is(p,td,th,h1,h2,h3,h4,.hint,.viz) a{font:inherit;color:var(--pen,currentColor);padding:0;border-radius:0;text-decoration:underline;overflow-wrap:anywhere}\nhr{border:0;border-top:1px solid color-mix(in srgb,currentColor 30%,transparent);margin:14px 0}\n/* A figure such as 0.31 stays on one line in a narrow cell. */\n:is(td,th).num,.dm-fig{white-space:nowrap}\n/* Words stay whole in cells. dmFit (paginate.js) lets them break only when the table would not fit. */\n:is(td,th){overflow-wrap:break-word}\n:is(.tight,.viz) :is(td,th),:is(td,th).brk{overflow-wrap:anywhere}\n/* Drawn signs keep the source character for copying and reading aloud. */\n.sign{display:inline-block;width:1.15em;height:1.08em;line-height:1;vertical-align:-.15em;text-align:center;color:transparent;background:center/contain no-repeat;print-color-adjust:exact;-webkit-print-color-adjust:exact}\n.sign.circle{background-image:var(--dm-sign-circle)}.sign.triangle{background-image:var(--dm-sign-triangle)}.sign.cross{background-image:var(--dm-sign-cross)}\n/* Code in a cell follows the cell, so a header name is not cut in the middle. */\n.paper :is(td,th) code{overflow-wrap:inherit}\ntable.snug :is(td,th):is(td,th){font-size:15px;line-height:1.35;padding:4px 3px}\nblockquote{margin:10px 0;padding-left:14px;border-left:3px solid color-mix(in srgb,var(--pen,#28569d) 45%,transparent);font:inherit}\nblockquote+blockquote{margin-top:-10px}\n/* Space around tables, visuals and code, the same in every theme. Dashboard uses its grid gap, memo repeats it in renderer/chat.css. */\n.paper>:is(table,.viz,pre,.dm-code){margin-block:18px}\n/* A sheet that starts with text keeps clear of the header line. */\n.paper>header+:is(p,blockquote){margin-top:14px}\n\n/* Short labels chosen by dmFit in paginate.js. */\n:is(td,th).keep{white-space:nowrap}\n/* A wide table on a phone. The right edge fades until the last column is reached. */\ntable.swipe{display:block;overflow-x:auto;scroll-snap-type:x proximity;overscroll-behavior-x:contain;-webkit-mask:linear-gradient(90deg,#000 calc(100% - 34px),#0003);mask:linear-gradient(90deg,#000 calc(100% - 34px),#0003)}\ntable.swipe.end{-webkit-mask:none;mask:none}\n/* The arrow says there is more to the right. It leaves once the last column shows. */\n.dm-slidebox{position:relative;margin-block:18px}\n.dm-slidebox>table{margin-block:0}\nbutton.dm-more:is(button){position:absolute;right:-17px;top:50%;z-index:2;width:40px;height:40px;margin:-20px 0 0;padding:0;border:0;border-radius:50%;background:var(--dm-more) center/100% 100% no-repeat;box-shadow:none;transition:opacity .25s}\ntable.end+button.dm-more{opacity:0;pointer-events:none}\n@media print{.dm-more{display:none}}\ntable.swipe :is(td,th):is(td,th){scroll-snap-align:start;min-width:3em;padding:6px 10px}\ntable.swipe :is(td,th):is(:last-child){scroll-snap-align:end}\ntable.swipe :is(td,th):not(.keep,.num){min-width:9em}\ntable.swipe :is(td,th):is(:first-child){scroll-snap-align:none;position:sticky;left:0;z-index:1;box-shadow:6px 0 6px -6px #0004;background:var(--dm-cell-edge),var(--dm-stick),var(--dm-row),var(--dm-stick-fill)}\ntable.swipe tr:first-child>:first-child{background:var(--dm-cell-edge),var(--dm-stick),var(--dm-head-row),linear-gradient(var(--dm-head-fill),var(--dm-head-fill)),var(--dm-stick-fill)}\n@media print{table.swipe{display:table;-webkit-mask:none;mask:none}}\n\n}\n@scope (.dm.document){\n\nnav div{flex-wrap:wrap}nav{position:relative;z-index:1;gap:4px}nav button{font-size:13px;padding:8px 10px}\n:scope > .plain{--surface:#edf2f7;--ink:#193553;--teal:#1a5374}\n:scope > .plain .paper{padding:5%}\n:scope > .dm-skin.theme-clipboard .sheet{box-sizing:border-box;position:relative;border:0;margin:24px auto 30px;padding:var(--top) var(--edge) calc(var(--edge) + 4px);border-radius:14px;background:#284766;box-shadow:inset 0 1px 1px #ffffff55,inset 0 -2px 2px #0002,0 3px #17304b,0 10px 16px #1d32471a;filter:none}\n:scope > .dm-skin.theme-clipboard .sheet:after{content:\"\";position:absolute;top:var(--top);left:50%;width:clamp(130px,30%,236px);height:auto;aspect-ratio:240/78;transform:translate(-50%,-64%);background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20240%2078%22%3E%3Cpath%20d%3D%22M5%2035Q5%2026%2014%2026H226Q235%2026%20235%2035L226%2063H14Z%22%20fill%3D%22%2320252a%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2225%22%20width%3D%22216%22%20height%3D%2211%22%20rx%3D%225%22%20fill%3D%22%23505760%22%2F%3E%3Crect%20x%3D%2221%22%20y%3D%2258%22%20width%3D%22198%22%20height%3D%225%22%20rx%3D%222%22%20fill%3D%22%2312161b%22%2F%3E%3Cpath%20d%3D%22M92%2046H148M92%2051H148%22%20stroke%3D%22%23555c64%22%20stroke-width%3D%222%22%2F%3E%3C%2Fsvg%3E\") center/contain no-repeat;filter:drop-shadow(0 2px 1px #0003);box-shadow:none;border-radius:0;pointer-events:none}\n:scope > .dm-skin.theme-clipboard .sheet .paper{display:block;background:#fffefa;box-shadow:1px 2px #d2d3d3,2px 4px #fff,3px 5px #0003,0 3px 8px #0002;border-radius:1px}\n:scope > .dm-skin.theme-clipboard .sheet{--top:clamp(35px,7vw,53px);--edge:clamp(10px,2vw,20px);scroll-margin-top:138px}\n.theme-clipboard .paper header{margin-top:14px}\n.theme-dashboard .paper{display:grid;gap:18px;grid-template-columns:repeat(2,minmax(0,1fr));background:#edf2f7;box-shadow:none}\n.theme-dashboard .paper>*{grid-column:1/-1;margin:0}\n.theme-dashboard .paper .viz{padding:16px;background:white;border-radius:12px;border:1px solid #dce5f0}\n.theme-dashboard .paper :is(.line,.donut,.bar,.progress,.timeline,.flow,.check,.tree){grid-column:auto}\n/* A chart with no chart beside it takes the full width. */\n.theme-dashboard .paper>.viz:not(.viz+.viz):not(:has(+.viz)){grid-column:1/-1}\n.theme-dashboard .paper .bar:has(+.compare){grid-column:1/-1}.theme-dashboard .paper .timeline+.flow+.tree{grid-column:1/-1}.theme-dashboard .paper .progress+.check+.kanban{grid-column:1/-1}.theme-dashboard .vkpi>div:first-child{background:#1e4068;color:white}.theme-dashboard .vkpi>div:first-child b{color:white}\n.theme-corporate .viz:has(>.vcap){display:grid;grid-template-columns:25% minmax(0,1fr);border-top:1px solid #cdd9df;padding-top:18px;gap:12px}\n.theme-corporate .viz:has(>.vcap)>:not(.vcap){grid-column:2}\n@media(max-width:690px){.theme-corporate .viz:has(>.vcap)>:not(.vcap){grid-column:1}.theme-dashboard .paper,.theme-corporate .viz:has(>.vcap){grid-template-columns:100%}}\n\n\n:scope > .dm-skin nav div{flex-wrap:wrap}\narticle:has(.landscape),article .sheet.landscape,.landscape .paper{max-width:1220px}\narticle:has(.landscape) .sheet:not(.landscape){max-width:860px;margin-inline:auto}\n\n@media print{article .sheet.landscape{page:dmwide}}\n.sheet+.sheet{margin-top:34px}\n.paper{align-content:start}\n.paper code,article>pre{font: .9em/1.5 Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}\n.paper :not(pre)>code{background:#859cb421;border-radius:4px;padding:1px 4px}\n@media print{.sheet+.sheet{break-before:page;margin-top:0}.sheet{margin-inline:auto!important;filter:none!important}.paper{min-height:0!important;box-shadow:none!important}}\n.theme-paper{--stamp:#967961}\n.theme-dot-grid{--stamp:#327e7a}\n.theme-tablet{--stamp:#7163a3}\n.theme-clipboard{--stamp:#315579}\n.theme-dashboard{--stamp:#456ea1}\n.theme-corporate{--stamp:#546273}\n[data-branding=off] header b{visibility:hidden}\n[data-branding=full] header b{position:relative;margin-right:25px}\n[data-branding=full] header b::after{\n content:\"\";position:absolute;left:calc(100% + 2px);top:50%;transform:translateY(-85%);\n width:23px;height:23px;pointer-events:none;\n background:var(--stamp);opacity:.21;\n mask:url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"%3E%3Cg transform=\"rotate(-13 50 50)\"%3E%3Cellipse cx=\"15\" cy=\"42\" rx=\"9\" ry=\"13\" transform=\"rotate(-32 15 42)\"/%3E%3Cellipse cx=\"36\" cy=\"22\" rx=\"10\" ry=\"14\" transform=\"rotate(-13 36 22)\"/%3E%3Cellipse cx=\"62\" cy=\"20\" rx=\"10\" ry=\"14\" transform=\"rotate(12 62 20)\"/%3E%3Cellipse cx=\"84\" cy=\"39\" rx=\"9\" ry=\"13\" transform=\"rotate(30 84 39)\"/%3E%3Cpath fill-rule=\"evenodd\" transform=\"translate(7 13) scale(.86)\" d=\"M20 71L24 48Q25 43 30 46L41 53Q50 50 59 53L70 45Q75 42 76 48L80 70C82 97 18 98 20 71ZM30 67Q37 71 44 67Q37 79 30 67ZM56 67Q63 71 70 67Q63 79 56 67Z\"/%3E%3C/g%3E%3C/svg%3E') center/contain no-repeat\n}\n@media(max-width:690px){[data-branding=full] header b::after{width:20px;height:20px}}\n/* The logo and the page label share one line. On the narrowest phones the paw gives up its room. */\n.paper>header>*{white-space:nowrap}\n@media(max-width:340px){[data-branding=full] header b{margin-right:0}[data-branding=full] header b::after{display:none}.paper>header span{letter-spacing:0}}\n\n:is(.theme-paper,.theme-dot-grid,.theme-tablet) .paper {\n  & dm-gap.dm-before { margin-inline-start:.09em }\n  & dm-gap.dm-after { margin-inline-end:.09em }\n  & dm-gap.dm-point { margin-inline:.1em .2em; font-weight:bold }\n}\n\n}\n@scope (.dm.document, .dm.memo){\n.viz{--accent:var(--pen);margin:16px 0;min-width:0;break-inside:avoid;font-size:var(--dm-viz-size);line-height:1.55;overflow-wrap:anywhere}\n.vcap{color:var(--teal);font-weight:bold;margin-bottom:9px}\n.vscroll{overflow:auto;max-width:100%}\n.vscroll table{width:100%;min-width:0;margin:0}\n.vscroll :is(th,td){max-width:18em;padding:6px clamp(3px,1vw,10px)}\n.viz.gantt .slot{position:relative;color:transparent}\n.viz.gantt .slot::before{content:\"\";position:absolute;inset:27% 0;background:var(--accent);pointer-events:none}\n/* On a phone a schedule puts each task on its own line above its bars, so every period stays in view and no word breaks. */\n@media(max-width:620px){\n.viz.gantt :is(table,tbody,thead){display:block}\n.viz.gantt tr{display:flex;flex-wrap:wrap}\n.viz.gantt tr:has(>:nth-child(14)){min-width:36em}\n.viz.gantt tr>:is(td,th){flex:1 1 1px;min-width:0;max-width:none;padding-inline:0;text-align:center;white-space:nowrap;border-inline:0}\n.viz.gantt tr>:is(td,th):first-child{flex:0 0 100%;text-align:start;white-space:normal;padding-bottom:0;border-bottom:0}\n/* The other chart tables follow the rule for wide tables: whole words, sliding sideways when they do not fit. */\n.viz:is(.compare,.matrix,.wbs) :is(td,th):not(.brk){overflow-wrap:break-word}\n.vscroll:has(table.swipe){overflow:visible}\n}\n.vrow,.vcheck>div{display:flex;gap:12px;align-items:center;padding:4px 0}\n.vrow span{flex:0 1 32%}.track{flex:1;background:#dfe8f0;height:12px;border-radius:3px;overflow:hidden}.track i{display:block;height:100%;background:var(--accent)}\n.progress .track i{background:var(--teal)}\n.bar .vrow b{text-align:right}\n.viz svg{width:100%;height:118px;stroke:var(--accent);stroke-width:3;fill:none;background:repeating-linear-gradient(#9abbcd40 0 1px,transparent 1px 32%);border-bottom:1px solid #bbcddd}\n.vlabels,.don{display:flex;text-align:center}.vlabels span{flex:1;min-width:0}\n.don{gap:15px;align-items:center;text-align:left;flex-wrap:wrap}.don>div:first-child{width:110px;aspect-ratio:1;border-radius:50%;mask:radial-gradient(circle,transparent 43%,black 44%);margin:auto}\n.don>div+div{flex:1;min-width:145px}.don i{width:10px;height:10px;border-radius:50%}.don span,.vcheck span{flex:1}\n.vcheck>div{border-bottom:1px solid #aec6dc80}.vcheck b{max-width:54%}.grade{color:#b33339;font-family:var(--dm-font)}\n.vtimeline>div{display:grid;grid-template-columns:30% 1fr;gap:10px;padding:5px 10px;border-left:2px solid var(--accent);position:relative}.vtimeline>div:before{content:\"\";position:absolute;top:14px;left:-5px;background:var(--accent);width:8px;height:8px;border-radius:50%}\n.vtimeline b{font-weight:400}.vtimeline span{color:var(--accent);font-weight:bold}\n.vkpi,.lanes,.vflow{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr));gap:9px}\n.vkpi>div,.lanes>div,.vflow>div{background:#bedbef42;border-radius:6px;padding:10px}\n.vkpi b,.vflow b{display:block;color:var(--accent)}.vkpi b{font-size:1.35em}.lanes>div>div{background:var(--paper);margin-top:6px;padding:6px}.vflow{display:flex;align-items:stretch;gap:22px;flex-wrap:wrap}.vflow>div{position:relative;flex:1 1 70px;min-width:0}.vflow>div+div:before{content:\"→\";position:absolute;left:-22px;top:30%;color:var(--accent)}\n.viz.line,.viz.flow{container-type:inline-size}\n/* Steps side by side get too narrow for words on a phone, so they stack. */\n@container(max-width:430px){\n .vflow{flex-direction:column}\n .vflow>div{flex:auto}\n .vflow>div+div:before{content:\"↓\";top:-24px;left:48%}\n}\n.viz .vlabels span{font-variant-numeric:tabular-nums}\n@container(max-width:400px){.viz .vlabels span{font-size:14px}}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .viz{--accent:#315caa}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .viz svg{overflow:visible;background:none;border:0}\n.sketch{display:none}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .sketch{display:inline}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .viz svg polyline{stroke-width:3.2;filter:url(#dmPaperInk)}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) :is(.track,.don>div:first-child,.don i){filter:url(#dmPaperInk)}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .track{height:16px;border-radius:30% 4% 15% 5%/17% 30% 40% 28%;background:#dce5ef88}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .track i{border-radius:5% 15% 9% 7%/22% 15% 24% 30%;background-image:repeating-linear-gradient(115deg,#ffffff50 0 1px,transparent 1px 4px);opacity:.86}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .don>div:first-child{position:relative;transform:rotate(-5deg);border-radius:49% 52% 50% 47%;opacity:.87}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .don>div:first-child:after{content:\"\";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 2px #243f69a6;background:repeating-linear-gradient(120deg,#ffffff55 0 1px,transparent 1px 4px)}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .viz.gantt .slot::before{filter:url(#dmPaperInk);opacity:.67;mix-blend-mode:multiply}\n\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .viz.bar .track{height:22px;background:none;border-radius:0;filter:none}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .viz.bar .track i{border-radius:0;opacity:1;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 22' preserveAspectRatio='none'%3E%3Cpath fill='%23315caa' fill-opacity='.94' d='M3 2Q24 .5 50 2T105 2T161 1.8T213 2T272 2T335 1.8Q365 .4 400 1.5L398 20Q374 21 351 20T299 20T243 20T183 20T125 20T64 20Q31 19 0 20Z'/%3E%3C/svg%3E\") center/100% 100% no-repeat}\n\n/* The plain family is the default. The hand family uses the same geometry with ink and paper colors. */\n.viz .chart-scroll {\n  max-width: 100%;\n  overflow-x: auto;\n}\n.viz .chart-scroll .dm-chart {\n  display: block;\n  width: 100%;\n  min-width: 0;\n  height: auto;\n  overflow: hidden;\n  background: none;\n  border: 0;\n  fill: none;\n  stroke: none;\n  --chart-blue: #27599e;\n  --chart-teal: #0a8278;\n  --chart-orange: #a75f17;\n  --chart-red: #b64347;\n  --chart-purple: #785395;\n  --chart-slate: #546b86;\n  --chart-blue-wash: #e1edfc;\n  --chart-teal-wash: #daf1ee;\n  --chart-orange-wash: #ffefd7;\n  --chart-red-wash: #ffdfdf;\n  --chart-overlap: #bad8e9;\n}\n.dm-chart text {\n  fill: #233850;\n  stroke: none;\n  font: 600 14px \"Malgun Gothic\", sans-serif;\n  text-anchor: middle;\n  dominant-baseline: central;\n}\n.dm-chart .small { font-size: 12px; font-weight: 400 }\n.dm-chart .big { font-size: 17px; font-weight: 700 }\n.dm-chart .left { text-anchor: start }\n.dm-chart .right { text-anchor: end }\n.dm-chart .white { fill: #fff }\n.dm-chart .c0 { --tone: var(--chart-blue); --wash: var(--chart-blue-wash) }\n.dm-chart .c1 { --tone: var(--chart-teal); --wash: var(--chart-teal-wash) }\n.dm-chart .c2 { --tone: var(--chart-orange); --wash: var(--chart-orange-wash) }\n.dm-chart .c3 { --tone: var(--chart-red); --wash: var(--chart-red-wash) }\n.dm-chart .c4 { --tone: var(--chart-purple) }\n.dm-chart .c5 { --tone: var(--chart-slate) }\n.dm-chart .h0 { --tone: #ecf3fb }\n.dm-chart .h1 { --tone: #c6def5 }\n.dm-chart .h2 { --tone: #88b5e1 }\n.dm-chart .h3 { --tone: #3769a1 }\n.dm-chart .h4 { --tone: #154782 }\n.dm-chart .solid { fill: var(--tone) }\n.dm-chart .wash { fill: var(--wash) }\n.dm-chart .overlap { fill: var(--chart-overlap); stroke: var(--chart-blue); stroke-width: 1.5 }\n.dm-chart .outline, .dm-chart .scatter-dot { stroke: var(--tone); stroke-width: 2 }\n.dm-chart .scatter-dot { fill: var(--tone) }\n.dm-chart .grid, .dm-chart .radar-grid { stroke: #b3c3d2; stroke-width: 1 }\n.dm-chart .dash { stroke-dasharray: 4 4 }\n.dm-chart .pen {\n  stroke: var(--tone);\n  stroke-width: 2;\n  stroke-linejoin: round;\n  stroke-linecap: round;\n}\n.dm-chart .axis { stroke-width: 1.4 }\n.dm-chart .radar-series {\n  fill: var(--tone);\n  fill-opacity: .12;\n  stroke: var(--tone);\n  stroke-width: 2.5;\n}\n.dm-chart .series1 { stroke-dasharray: 6 4 }\n.dm-chart .series2 { stroke-dasharray: 2 3 }\n.dm-chart .series3 { stroke-dasharray: 8 3 2 3 }\n.dm-chart .radar-dot { fill: var(--paper, #fff); stroke: var(--tone); stroke-width: 1.7 }\n.dm-chart .pencil-wash { fill: var(--tone); opacity: .105 }\n.dm-chart .pencil-stroke {\n  stroke: var(--tone);\n  stroke-width: 3;\n  opacity: .105;\n}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .viz .chart-scroll .dm-chart {\n  --chart-blue: #315caa;\n  --chart-teal: #168171;\n  --chart-orange: #ac601c;\n  --chart-red: #b94340;\n  --chart-blue-wash: #cbe3ff;\n  --chart-teal-wash: #b3ebdd;\n  --chart-orange-wash: #ffe2ad;\n  --chart-red-wash: #ffcbc4;\n  --chart-overlap: #fff396;\n}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart text {\n  font-family: var(--dm-font, sans-serif);\n  font-size: 16px;\n}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .small { font-size: 14px }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .big { font-size: 19px }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .ink { filter: var(--chart-ink) }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .h1 { --tone: #cfdef8 }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .h2 { --tone: #9abbe9 }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .h3 { --tone: #3d69a9 }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .h4 { --tone: #254b90 }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .scatter-dot { fill: var(--wash) }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .topic { fill: #fff190 }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .topic-label { fill: #233850 }\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .dm-chart .radar-series { fill: var(--chart-pencil); fill-opacity: 1 }\n\n/* The drawing shrinks on a phone, so it uses the side margins and its text grows to stay near 13px. */\n@media(max-width:620px){\n  .viz:has(>.chart-scroll) { margin-inline: -12px }\n  .viz .chart-scroll .dm-chart text { font-size: 21px }\n  .viz .chart-scroll .dm-chart .small { font-size: 20px }\n  .viz .chart-scroll .dm-chart .big { font-size: 25px }\n}\n\n/* Drawing rules for the visuals. Family looks come from the pair names in assets/pairs.css. */\n.viz.progress{height:auto;overflow:visible;display:block;border-radius:0;background:none;margin-block:16px}\n.viz.progress .vrow{display:grid;grid-template-columns:minmax(0,30%) minmax(0,1fr) 4.2em;gap:8px}\n.viz.progress .vrow b{text-align:right;font-variant-numeric:tabular-nums}\n.viz.progress .track{height:16px;filter:none;background:#dce6ed;border-radius:3px}\n.viz.progress .track i{background:#147e78;border-radius:0;opacity:1}\n/* Both styles keep text and actual measurements out of displacement filters. */\n.viz :is(.vkpi,.lanes,.vflow)>div,.viz .lanes>div>div{border-radius:var(--dm-card)}\n.viz :is(.vcheck,.vtimeline)>div{position:relative}\n.viz :is(.vcheck,.vtimeline)>div:after{content:\"\";position:absolute;pointer-events:none;filter:var(--dm-edge)}\n.viz:is(.scatter,.waterfall,.pyramid) .dm-chart :is(.grid,.axis){filter:var(--dm-rule)}\n.viz:is(.venn,.mind,.cycle,.heatmap,.stack,.scatter,.pyramid,.waterfall) .dm-chart .ink{filter:var(--chart-ink,none)}\n:is(.theme-clipboard,.theme-dashboard,.theme-corporate) .viz .dm-chart .ink{filter:none}\n:is(.theme-clipboard,.theme-dashboard,.theme-corporate) .viz :is(.grade,.vcheck,.vlabels){font-family:inherit}\n:is(.theme-paper,.theme-dot-grid,.theme-tablet,:scope.memo) .viz{\n & :is(.vkpi,.lanes,.vflow)>div,& .lanes>div>div{position:relative;isolation:isolate;background:none}\n & :is(.vkpi,.lanes,.vflow)>div:after,& .lanes>div>div:after{\n   content:\"\";position:absolute;inset:1px;z-index:-1;pointer-events:none;\n   background:#dce9fb;border-radius:var(--dm-card);filter:var(--dm-edge)\n }\n & :is(.vkpi,.lanes,.vflow)>div:nth-child(even):after{background:#cfede7}\n & .lanes>div>div:after{background:#fffef9}\n & .vflow>div+div:before{font-family:var(--dm-font);font-weight:bold;transform:rotate(-5deg)}\n & .don{padding-block:6px}\n & .vcheck>div{border:0;padding-block:7px}\n & .vcheck>div:after{bottom:0;left:0;right:0;height:4px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20300%205%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M1%203%20Q68%201%20147%203%20T299%202%22%20fill%3D%22none%22%20stroke%3D%22%23869ab1%22%20stroke-width%3D%221.45%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E\") center/100% 100% no-repeat;filter:none}\n & .vtimeline>div{border:0;padding-left:16px}\n & .vtimeline>div:after{top:0;bottom:0;width:5px;left:0;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%206%20100%22%20preserveAspectRatio%3D%22none%22%3E%3Cpath%20d%3D%22M3%200%20C1%2027%205%2066%203%20100%22%20fill%3D%22none%22%20stroke%3D%22%23345b99%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E\") center/100% 100% no-repeat;filter:none}\n & .vtimeline>div:before{left:-3px;width:11px;height:10px;border-radius:55% 40% 52% 48%;transform:rotate(-18deg);filter:var(--dm-edge)}\n &.progress .track{height:20px;background:#dce6ea;border-radius:var(--dm-card);filter:var(--dm-edge)}\n &.progress .track i{background:#248e88;border-radius:var(--dm-card);clip-path:polygon(0 6%,30% 2%,67% 7%,99% 0,100% 91%,68% 98%,25% 94%,0 100%)}\n &.progress .track i[style^=\"width:100\"]{clip-path:none;border-radius:0}\n &:is(.scatter,.waterfall,.pyramid) .dm-chart .grid{stroke:#788ca8;stroke-width:1.5}\n &:is(.scatter,.waterfall,.pyramid) .dm-chart .dash{stroke-dasharray:7 4 4 5 9 4;stroke-linecap:round}\n &.scatter .dm-chart .scatter-dot{stroke-width:2.6;fill:var(--wash);filter:var(--dm-rule)}\n &.waterfall .dm-chart rect.ink{filter:var(--dm-rule)}\n}\n/* A branching flow carries both shapes. The family picks one; flowmap and flowlist insist on theirs. */\n.viz .fmap{display:var(--dm-flow-map)}\n.viz .flist{display:var(--dm-flow-list);gap:8px}\n.viz.flowmap .fmap{display:block}.viz.flowmap .fmap+.flist{display:none}\n.viz .flist:first-child{display:grid}\n.viz .fmap svg{display:block;width:100%;max-width:400px;height:auto;margin:auto;background:none;border:0;overflow:visible;stroke:none}\n.viz .fpen{display:var(--dm-flow-pen)}.viz .frule{display:var(--dm-flow-rule)}\n.viz .fmap :is(.fs,.fq,.fe){filter:var(--dm-edge)}\n.viz .fs{fill:var(--dm-flow-step);--flow:var(--dm-flow-step)}\n.viz .fq{fill:var(--dm-flow-ask);--flow:var(--dm-flow-ask)}\n.viz .fe{fill:var(--dm-flow-end);--flow:var(--dm-flow-end)}\n.viz .fl{fill:none;stroke:var(--accent);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.viz .fo{stroke:var(--accent);stroke-width:1.6}\n.viz .fmap text{fill:#233850;stroke:none;font:700 var(--dm-flow-size) var(--dm-font);dominant-baseline:central}\n.viz .fmap .fw{fill:var(--accent);font-weight:400;font-size:calc(var(--dm-flow-size) - 1.8px)}\n.viz .flist>div{position:relative;isolation:isolate;padding:9px 12px 9px 36px}\n.viz .flist>div:before{content:\"\";position:absolute;inset:0;z-index:-1;background:var(--flow);border-radius:7px;filter:var(--dm-edge)}\n:is(.theme-clipboard,.theme-dashboard,.theme-corporate) .viz .flist>.fq:before{box-shadow:inset 0 0 0 1.4px var(--accent)}\n.viz .flist>div>b{position:absolute;left:12px;color:var(--accent)}\n.viz .flist div div{display:flex;gap:10px;padding-top:4px}\n.viz .flist div div b{flex:0 0 3.4em;color:var(--accent)}\n.viz .flist div div b:empty{display:none}\n\n/* Tree: each step hangs from the line of the step above it. */\n.viz .tnode{position:relative;padding:4px 0}\n.viz .tkids{padding-left:2em}\n.viz .tname{position:relative;isolation:isolate;display:inline-block;padding:4px 12px}\n.viz .tname:before{content:\"\";position:absolute;inset:0;z-index:-1;background:var(--dm-flow-step);border-radius:7px;filter:var(--dm-edge)}\n.viz .tkids .tname:before{background:var(--dm-flow-end)}\n.viz .tkids .tkids .tname:before{background:var(--dm-tree-leaf)}\n.viz .tname b{margin-right:.6em;color:var(--accent);font-weight:700}\n.viz .tkids>.tnode:before,.viz .tkids>.tnode:not(:last-child):after{content:\"\";position:absolute;left:-1em;border:0 solid var(--accent)}\n.viz .tkids>.tnode:before{top:-1px;width:.95em;height:calc(.775em + 9px);border-width:0 0 1.8px 1.8px;border-bottom-left-radius:var(--dm-tree-bend)}\n.viz .tkids>.tnode:not(:last-child):after{top:0;bottom:0;border-left-width:1.8px}\n\n}\n.dm.memo{--ink:#29333e;--sub:#506074;--pen:#28569d;--red:#da4748;--teal:#10675f;--yellow:#fdf8a2;--blue:#cee4f5;--mint:#adeddc;--pink:#f8d5dc;--paper:#fff;--surface:#eaeae7;--line:#d9e6f1}\n\n/* A memo is light paper in a dark chat too, like Notes and Report. */\n.dm.memo{background:linear-gradient(175deg,color-mix(in srgb,#fff 69%,#ffe569),color-mix(in srgb,#fff 81%,#ffdf63));color:#243544;color-scheme:light;padding:18px 23px 22px;border-radius:2px 2px 18px 2px;position:relative;line-height:1.65;word-break:keep-all}\n.dm.memo:after{content:\"\";position:absolute;bottom:0;right:0;width:20px;height:20px;background:linear-gradient(135deg,#0001,#fff5 48%,var(--background,#fff) 52%);border-top-left-radius:7px}\n/* Memo is in the hand family. Marks, underlines and table rules come from assets/ink.css and the hand values in assets/pairs.css. */\n.dm.memo table{border-collapse:collapse;width:100%}\n.dm.memo>:is(table,.viz,pre,.dm-code){margin-block:18px}\n.dm.memo>:last-child{margin-bottom:0}\n.dm.memo :is(th,td){text-align:left;padding:5px 11px}\n@media(max-width:620px){.dm.memo :is(th,td){padding:5px}}\n\n.dm.memo{font:var(--dm-text-font);overflow-wrap:anywhere}\n.dm.memo :is(p,h1,h2){margin:0 0 6px}\n.dm.memo code{font:.9em/1.5 Consolas,monospace;background:#859cb421;border-radius:4px;padding:1px 4px}\n.dm.memo h1{font-size:1.3em}\n.dm.memo h2{font-size:1.06em}\n.dm{display:flow-root;max-width:100%;box-sizing:border-box}\n.dm pre.code{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.65 Consolas,monospace;background:#7c93b218;padding:12px}\n.dm .viz .track,.dm .paper>*{min-width:0}\n.dm .paper table{max-width:100%}\n\n.dm .dm-skin{display:flow-root;padding-block:20px}\n.dm .paper p,.dm.memo p{font:inherit;color:inherit}\n.dm .paper :is(h1,h2,header){font-family:var(--dm-font)}\n.dm .paper header span{font-family:system-ui,sans-serif}\n.dm .paper :is(td,th):not(.slot){color:inherit}\n\n/* Below the paper, where reading ends. Page turning sits in the middle and show-all at the right edge of the paper, so a thumb on the arrow does not land on it.\n   On a phone the button says only its first word, which leaves room for both. */\n.dm nav.dm-pager{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(max-content,1fr);column-gap:16px;margin:0 auto;padding:14px 0 0;max-width:860px;position:static}\n.dm nav.dm-pager div{grid-column:2;grid-row:1;flex-wrap:nowrap}.dm nav.dm-pager div+div{grid-column:3;justify-self:end}\n.dm article:has(.landscape) nav.dm-pager{max-width:1220px}\n.dm nav.dm-pager[hidden],.dm nav.dm-pager [hidden]{display:none}\n.dm nav.dm-pager div{align-items:center}\n.dm nav.dm-pager output{font:var(--dm-button-font);min-width:4.5em;text-align:center;font-variant-numeric:tabular-nums}\n.dm nav.dm-pager div,.dm nav.dm-pager div+div{background:none;padding:0;gap:6px}\n/* The look comes from the pair names in assets/pairs.css. !important keeps it over the host's own button defaults. */\n.dm nav.dm-pager button{border:var(--dm-button-edge)!important;border-radius:var(--dm-button-radius)!important;background:var(--dm-button-fill)!important;color:inherit;box-shadow:none!important}\n.dm nav.dm-pager button[data-go=\"1\"]{border-radius:var(--dm-button-radius-alt)!important}\n.dm nav.dm-pager button[data-go]{font-size:20px;line-height:1;padding:6px 13px}\n.dm nav.dm-pager button[data-all]{font:var(--dm-button-font)}\n@media(max-width:620px){.dm nav.dm-pager button[data-all] span{display:none}}\n.dm nav.dm-pager button:hover:not(:disabled){background:var(--dm-button-hover)!important}\n.dm nav.dm-pager button:disabled{opacity:.3;cursor:default}\n.dm article.dm-paged>.sheet:not(.dm-on){display:none}\n.dm article.dm-paged>.sheet{margin-top:0}\n/* The space around a centred sheet stays inside the article. */\n.dm article.dm-paged{display:flow-root}\n/* While a finger drags the paper, it must not widen the page. */\n.dm article.dm-slide{overflow-x:clip}\n.dm article.dm-slide>.sheet{will-change:transform}\n@media print{.dm nav.dm-pager{display:none}.dm article.dm-paged>.sheet:not(.dm-on){display:block}}\n/* A memo is yellow paper, so its default highlight is apricot. Mint, blue and pink keep their own colours. */\n.dm.memo mark:not(.mint,.blue,.pink){--wash:#ffcfae;--overlap:#fbbd95;--dm-mark:var(--dm-mark-tint)}\n/* The fixed column of a swiped table hides what slides under it, so it takes the memo's own paper. */\n.dm.memo{--dm-stick-fill:#fff6cf}\n/* Memos sit outside the document scope, so they repeat the hand spacing of assets/page.css. */\n.dm.memo dm-gap.dm-before{margin-inline-start:.09em}\n.dm.memo dm-gap.dm-after{margin-inline-end:.09em}\n.dm.memo dm-gap.dm-point{margin-inline:.1em .2em;font-weight:bold}\n";
  var themes = ['paper','dot-grid','tablet','corporate','dashboard','clipboard'];
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hl(color, body) { return '<mark class="mk ' + (color || '') + '">' + body + '</mark>'; }
  function pen(body) { return '<u>' + body + '</u>'; }
  // Web addresses only, with one level of parentheses inside the address.
  var LINK = /(?<!!)\[([^\[\]]+)\]\((https?:\/\/(?:[^\s()]|\([^\s()]*\))+)\)/g;
  // A link to a local path cannot open from the page, so only its label is shown.
  var PATHLINK = /(?<!!)\[([^\[\]]+)\]\((?!https?:)[^\s()]*[.\/#][^\s()]*\)/g;
  var ITEM = /^(\s*)([-*+]|\d{1,3}[.)])\s+(.+)$/;
  // One block per item, so a list can continue on the next sheet.
  function item(m) {
    var depth = Math.min(3, Math.floor(m[1].replace(/\t/g, '  ').length / 2));
    var task = m[3].match(/^\[([ xX])\]\s+(.+)$/), marker = task ? (task[1] === ' ' ? '☐' : '☑') : /\d/.test(m[2]) ? m[2] : '•';
    return '<p class="item" style="--depth:' + depth + '"><span class="marker">' + marker + '</span><span>' + inline((task ? task[2] : m[3]).trim()) + '</span></p>';
  }
  function inline(s) {
    var codes = [];
    s = s.replace(/`([^`]+)`/g, function (_, c) { codes.push('<code>' + esc(c) + '</code>'); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = esc(s).replace(/\\\|/g, '|');
    s = s.replace(LINK, function (_, text, url) {
      codes.push('<a href="' + url + '" target="_blank" rel="noopener">');
      return '\u0000' + (codes.length - 1) + '\u0000' + text + '</a>';
    });
    s = s.replace(PATHLINK, '$1');
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/~~(?=\S)(.+?)~~/g, '<del>$1</del>');
    s = s.replace(/⟪([^⟪⟫]+)⟫/g, function (_, b) { return pen(b); });
    s = s.replace(/⟦(?:(mint|blue|pink):)?([^⟦⟧]+)⟧/g, function (_, c, b) { return hl(c, b); });
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return codes[+i]; });
  }
  // A pipe inside inline code belongs to the code, not to the table.
  function cells(line) {
    line = line.trim().replace(/`[^`]*`/g, function (c) { return c.replace(/(?<!\\)\|/g, '\\|'); });
    return line.replace(/^\||(?<!\\)\|$/g, '').split(/(?<!\\)\|/).map(function (c) { return c.trim().replace(/\\\|/g, '|'); });
  }
  // Thousands separators are fine: 1,204 draws as 1204 and keeps its label.
  function num(v) { return /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(v) ? Number(v.replace(/,/g, '')) : NaN; }
  // Preserve the source characters; only the handwritten themes enable spacing.
function spaceHandwriting(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walk.nextNode()) {
    const n = walk.currentNode;
    if (!n.parentElement.closest('pre,code,kbd,samp,header,title,desc,dm-gap,.sign') &&
        /[\p{L}\p{N}][\p{P}\p{S}]|[\p{P}\p{S}][\p{L}\p{N}]/u.test(n.data)) nodes.push(n);
  }
  for (const node of nodes) {
    const parts = node.data.split(/(?<=[\p{L}\p{N}])(?=[\p{P}\p{S}])|(?<=[\p{P}\p{S}])(?=[\p{L}\p{N}])/u);
    if (node.parentElement.localName === 'text') {
      // Offsets on the text itself. Nested tspans sit higher or lower than their neighbours on some phones.
      const gaps = parts.flatMap((part, i) => [...part].map((_, j) => i && !j ? '.09em' : '0'));
      node.parentElement.setAttribute('dx', gaps.join(' '));
      continue;
    }
    const fragment = document.createDocumentFragment();
    parts.forEach((part,i) => {
      if (/^[\p{S}\p{P}]/u.test(part)) {
        const mark = document.createElement('dm-gap');
        // The hand font hides a decimal point between digits, so 6.8 reads as 68. Give it a wider gap.
        const point = /^[.,:]$/.test(part) && /\d$/.test(parts[i-1] || '') && /^\d/.test(parts[i+1] || '');
        mark.className = (point ? 'dm-point ' : '') + (i ? 'dm-before ' : '') + (i < parts.length-1 ? 'dm-after' : '');
        mark.textContent = part;
        fragment.append(mark);
      } else fragment.append(part);
    });
    node.replaceWith(fragment);
  }
}

  // Shared sheet splitter for saved HTML (page.js) and the chat renderer (d.js).
// el: an <article> holding .sheet children (and optionally a footer to insert before).
// items: the block nodes captured once from the first .paper, header excluded.
// On narrow screens (the 620px layout break in notebook.css and page.css) a sheet is as tall as its content.
const DM_NARROW='(max-width:620px)'
// A phone held sideways is wider than that, but only about 300px of it is visible. It keeps the phone layout.
// The screen is measured, not the window, because a chat widget starts out in a short frame on a PC too.
function dmPhone(){return matchMedia(DM_NARROW).matches||Math.min(screen.width,screen.height)<=500}
// Safari may end a line after the comma in 3,680, which reads as two numbers. Keep such a figure on one line.
function dmFigures(root){
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),found=[]
 while(walk.nextNode()){const n=walk.currentNode;if(/\d,\d{3}/.test(n.data)&&!n.parentElement.closest('svg,pre,code,.dm-fig'))found.push(n)}
 for(const n of found){
  const parts=n.data.split(/(\d{1,3}(?:,\d{3})+)/)
  n.replaceWith(...parts.map((text,i)=>{
   if(i%2===0)return text
   const fig=document.createElement('span');fig.className='dm-fig';fig.textContent=text;return fig
  }))
 }
}
// When a table is wider than its page: break long tokens, then use smaller type, and break every word only as a last resort.
function dmFit(root){
 for(const t of root.matches('table')?[root]:root.querySelectorAll('table')){
  if(t.closest('.viz')&&!(dmPhone()&&t.closest('.compare,.matrix,.wbs')))continue
  const box=t.parentElement,s=getComputedStyle(box),room=box.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)+1
  t.classList.remove('snug','tight','swipe','end');t.querySelectorAll('.brk,.keep').forEach(c=>c.classList.remove('brk','keep'))
  // A short label such as "빈 칸" stays on one line while the table still fits.
  const short=[...t.querySelectorAll('td,th')].filter(c=>c.textContent.length<=8&&c.textContent.includes(' '))
  short.forEach(c=>c.classList.add('keep'))
  if(t.offsetWidth>room)short.forEach(c=>c.classList.remove('keep'))
  if(t.offsetWidth<=room)continue
  for(const c of t.querySelectorAll('td,th'))if(c.textContent.split(/\s+/).some(w=>w.length>12))c.classList.add('brk')
  if(t.offsetWidth>room)t.classList.add('snug')
  if(t.offsetWidth<=room)continue
  if(!dmPhone()){t.classList.add('tight');continue}
  // On a phone the table keeps its reading size and slides sideways under a fixed first column.
  t.classList.remove('snug');t.classList.add('swipe')
  t.querySelectorAll('td,th').forEach(c=>{c.classList.remove('brk');c.classList.toggle('keep',c.textContent.length<=12)})
 }
 dmRest(root)
}
// A swiped table comes to rest with a whole column beside the fixed first one.
function dmRest(root){
 root.querySelectorAll('table.swipe').forEach(t=>{t.style.scrollPaddingLeft=t.rows[0].cells[0].offsetWidth+'px'})
}
// A sheet that is not on screen has no size, so it says nothing about how far a table was slid.
function dmEnd(t){
 if(t.clientWidth)t.classList.toggle('end',t.matches('.swipe')&&t.scrollLeft+t.clientWidth>=t.scrollWidth-4)
}
document.addEventListener('scroll',e=>{if(e.target.matches?.('table.swipe'))dmEnd(e.target)},true)
// Turning to a sheet gives its table a size again.
const dmSeen=window.ResizeObserver&&new ResizeObserver(all=>all.forEach(e=>dmEnd(e.target)))
function dmUnbox(root){
 root.querySelectorAll('.dm-slidebox').forEach(box=>box.replaceWith(box.firstChild))
}
// Put an arrow beside every swiped table, once the layout is final. Pressing it slides about one screen.
function dmArrows(root){
 dmUnbox(root);dmRest(root)
 root.querySelectorAll('table.swipe').forEach(t=>{
  const box=document.createElement('div'),go=document.createElement('button')
  box.className='dm-slidebox';go.className='dm-more';go.type='button'
  go.setAttribute('aria-label',/[가-힣]/.test(root.textContent)?'표 오른쪽 더 보기':'Show more columns')
  go.onclick=()=>t.scrollBy({left:t.clientWidth-t.rows[0].cells[0].offsetWidth-20,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
  t.before(box);box.append(t,go)
  dmSeen?.observe(t)
 })
}
function dmPaginate(el,items,{paged=true,kind='notes'}={}){
 items.forEach(dmUnbox);items.forEach(dmFigures)
 // A column too narrow for a landscape sheet, or any phone, stays in one flow, so no half-empty page is left behind.
 if(paged&&(el.clientWidth<740||dmPhone()))items=items.filter(n=>!n.matches('template[data-direction]'))
 const pages=[],end=el.querySelector(':scope>footer')
 el.querySelectorAll(':scope>.sheet').forEach(node=>node.remove())
 let paper,limit,wide=false
 const narrow=dmPhone()
 function height(sheet){
  if(!paged)return Infinity
  if(narrow)return 700
  const w=sheet.clientWidth
  return sheet.matches('.landscape')&&w>=740?Math.round(w/1.414):Math.max(700,Math.round(w*1.38))
 }
 function add(){
  const sheet=document.createElement('div')
  sheet.className=wide?'sheet landscape':'sheet'
  sheet.innerHTML='<div class="paper"><header><b>DeskMate</b><span></span></header></div>'
  el.insertBefore(sheet,end)
  paper=sheet.firstChild
  pages.push(paper)
  limit=height(sheet)
 }
 let count=0
 // A drawing cannot continue on the next sheet. On a fixed-size sheet it gets a little smaller before it moves on and leaves a gap.
 function shrink(node){
  const svg=narrow?null:node.querySelector(':scope>:is(.fmap,.chart-scroll)>svg')
  if(!svg||!svg.getClientRects().length)return false
  const {width,height:tall}=svg.getBoundingClientRect(),fit=tall-(paper.offsetHeight-limit)
  // A flow has larger text than a chart, so it can give up more.
  if(fit<tall*(node.querySelector('.fmap')?.65:.8))return false
  Object.assign(svg.style,{maxWidth:Math.floor(width*fit/tall)+'px',marginInline:'auto'})
  if(paper.offsetHeight<=limit)return true
  svg.style.maxWidth=svg.style.marginInline=''
  return false
 }
 function place(nodes,fresh=false){
  // A phone sheet has no fixed height, so a title with a short lead takes the next drawing along instead of standing alone.
  const room=narrow&&!nodes.at(-1).matches('table,:has(>table)')&&paper.offsetHeight<limit*.4?limit*1.4:limit
  const previous=paper.children.length
  paper.append(...nodes)
  nodes.forEach(dmFit)
  if(paper.offsetHeight<=room)return
  if(shrink(nodes.at(-1)))return
  const node=nodes.at(-1),table=node.matches('table')?node:node.querySelector(':scope>div>table')
  // A short table or a schedule moves to the next phone sheet whole. Its last rows alone there would need the header again.
  const whole=narrow&&(table?.rows.length<=5||node.matches('.gantt')&&table.offsetHeight<=limit)
  if(table&&table.rows.length>3&&!whole){
   node.remove()
   let rest=[...table.rows].slice(1)
   while(rest.length){
    const part=node.cloneNode(true),t=part.matches('table')?part:part.querySelector('table')
    const dest=t.rows[0].parentNode
    for(const row of [...t.rows].slice(1))row.remove()
    paper.append(part)
    let cut=0
    // On a phone the last two rows may run a little long, so they do not move to a sheet of their own.
    const most=()=>narrow&&rest.length-cut<=2?limit*1.2:limit
    for(const row of rest){
     dest.append(row.cloneNode(true))
     if(paper.offsetHeight>most()&&cut>0){dest.lastChild.remove();break}
     cut++
    }
    if((cut<2||paper.offsetHeight>most())&&previous>1&&!fresh&&rest.length===table.rows.length-1){
     part.remove();add();paper.append(...nodes.slice(0,-1));return place([node],true)
    }
    if(rest.length-cut===1&&cut>2){dest.lastChild.remove();cut--}
    rest=rest.slice(cut)
    if(rest.length)add()
   }
  }else if(previous>1){
   // On a phone a heading and its one lead paragraph go along with their table or drawing.
   const p=nodes[0].previousElementSibling,h=p?.previousElementSibling
   const lead=narrow&&p.matches('p')&&h?.matches('h2,h3')&&[...paper.children].indexOf(h)>1&&!nodes.some(n=>n.matches('p,h2,h3,ul,ol'))?[h,p]:[]
   add();paper.append(...lead,...nodes)
  }
 }
 // A landscape section joins a mostly empty sheet (a title and a short lead) when all of it fits there.
 function join(section){
  const sheet=paper.parentElement,top=paper.getBoundingClientRect().top
  if(!wide||sheet.matches('.landscape')||paper.lastElementChild.getBoundingClientRect().bottom-top>limit*.4)return false
  sheet.classList.add('landscape')
  paper.append(...section);section.forEach(dmFit)
  const fits=paper.offsetHeight<=height(sheet)
  section.forEach(n=>n.remove())
  if(fits)limit=height(sheet)
  else sheet.classList.remove('landscape')
  return fits
 }
 for(let i=0;i<items.length;i++){
  if(items[i].matches('template[data-direction]')){
   wide=items[i].dataset.direction==='landscape'
   let end=i+1
   while(end<items.length&&!items[end].matches('template[data-direction]'))end++
   if(!paper||!join(items.slice(i+1,end)))paper=null
   continue
  }
  if(!paper)add()
  const group=[]
  // A heading, or a short line that introduces a table or drawing, stays with what follows.
  const leads=(n,next)=>n.matches('h1,h2,h3,h4')?!next.matches('template'):n.matches('p')&&n.textContent.length<=40&&next.matches('table,pre,.viz,.dm-code,:has(>table)')
  while(i<items.length-1&&leads(items[i],items[i+1]))group.push(items[i++])
  group.push(items[i]);place(group)
 }
 dmArrows(el)
 pages.forEach((p,i)=>{
  p.querySelector('header span').textContent=(kind==='report'?'REPORT':'NOTES')+'　/　'+(i+1)+(pages.length>1?'  ·  '+pages.length:'')
  p.style.counterReset='section '+count
  count+=p.querySelectorAll('h2').length
  if(!narrow&&(pages.length>1||p.parentElement.matches('.landscape')))p.style.minHeight=height(p.parentElement)+'px'
 })
 return pages.length
}

  // Browser port of extra_charts.py. Uses esc() and inline() from the enclosing runtime.
var extraChartSeq = 0;
function extraChart(kind, head, rows) {
  var TYPES = 'venn mind heatmap radar stack scatter waterfall pyramid cycle'.split(' ');
  function Bad() {}
  function require(ok) { if (!ok) throw new Bad(); }
  try {
    if (TYPES.indexOf(kind) < 0 || !Array.isArray(head) || !head.length ||
        !Array.isArray(rows) || !rows.length) return null;
    var all = [head].concat(rows);
    for (var r = 0; r < all.length; r++) {
      if (!Array.isArray(all[r]) || all[r].length !== head.length) return null;
      for (var q = 0; q < all[r].length; q++) {
        if (typeof all[r][q] !== 'string') return null;
        for (var ch of all[r][q]) {
          var o = ch.codePointAt(0);
          if ((o < 32 && o !== 9) || (o >= 0xD800 && o <= 0xDFFF) || o === 0xFFFE || o === 0xFFFF) return null;
        }
      }
    }
    head = head.map(function (c) { return c.trim(); });
    rows = rows.map(function (row) { return row.map(function (c) { return c.trim(); }); });
    return build(kind, head, rows);
  } catch (e) {
    if (e instanceof Bad) return null;
    throw e;
  }

  function unesc(s) {
    return s.replace(/&(lt|gt|quot|#39|#x27|amp);/g, function (_, n) {
      return { lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", amp: '&' }[n];
    });
  }
  function plain(v) { return unesc(inline(v).replace(/<[^>]*>/g, '')); }
  // Exact decimal: {i: BigInt scaled, s: scale}
  function dec(v, signed) {
    require(v.length <= 40 && /^[+-]?[0-9]+(?:\.[0-9]+)?$/.test(v));
    var neg = v[0] === '-', body = v.replace(/^[+-]/, ''), p = body.split('.');
    var frac = p[1] || '', i = BigInt(p[0] + frac);
    var lim = BigInt('1000000000000000' + '0'.repeat(frac.length));
    require(i <= lim && (signed || !/^[+-]/.test(v)));
    return { i: neg ? -i : i, s: frac.length };
  }
  function num(v, signed) { dec(v, signed); return Number(v); }
  function sum(list) {
    var s = 0, t = 0n;
    list.forEach(function (d) { s = Math.max(s, d.s); });
    list.forEach(function (d) { t += d.i * 10n ** BigInt(s - d.s); });
    return { i: t, s: s };
  }
  function scale(d, s) { return d.i * 10n ** BigInt(s - d.s); }
  function toNum(d) { return Number(d.i) / Math.pow(10, d.s); }
  function strip(m) { return m.indexOf('.') < 0 ? m : m.replace(/0+$/, '').replace(/\.$/, ''); }
  // Python float format '.{p}g'
  function g(v, p) {
    if (v === 0) return Object.is(v, -0) ? '-0' : '0';
    var parts = v.toExponential(p - 1).split('e'), e = +parts[1];
    if (e < -4 || e >= p) return strip(parts[0]) + 'e' + (e < 0 ? '-' : '+') + String(Math.abs(e)).padStart(2, '0');
    return strip(v.toFixed(Math.max(0, p - 1 - e)));
  }
  // Python Decimal format '.15g'
  function dg(d) {
    var neg = d.i < 0n, digits = (neg ? -d.i : d.i).toString(), exp = -d.s;
    if (digits.length > 15) {
      var cut = digits.length - 15, base = 10n ** BigInt(cut), n = BigInt(digits);
      var qt = n / base, rem = n % base, half = base / 2n;
      if (rem > half || (rem === half && qt % 2n === 1n)) qt += 1n;
      digits = qt.toString(); exp += cut;
      if (digits.length > 15) { digits = digits.slice(0, 15); exp += 1; }
    }
    var left = exp + digits.length, dot = exp <= 0 && left > -6 ? left : 1, out;
    if (dot <= 0) out = '0.' + '0'.repeat(-dot) + digits;
    else if (dot >= digits.length) out = digits + '0'.repeat(dot - digits.length);
    else out = digits.slice(0, dot) + '.' + digits.slice(dot);
    if (left !== dot) out += 'e' + (left - dot >= 0 ? '+' : '') + (left - dot);
    return (neg ? '-' : '') + out;
  }
  // Python format(Decimal.normalize(), 'f')
  function df(d) {
    var neg = d.i < 0n, s = (neg ? -d.i : d.i).toString().padStart(d.s + 1, '0');
    var out = d.s ? s.slice(0, s.length - d.s) + '.' + s.slice(s.length - d.s) : s;
    out = strip(out);
    return (neg && out !== '0' ? '-' : '') + out;
  }
  function f(x, n) { return x.toFixed(n); }

  // Round steps of 1, 2 or 5 that cover the range.
  function ticks(low, high) {
    var raw = (high - low) / 5, base = Math.pow(10, Math.floor(Math.log10(raw))), list = [];
    var step = base * [1, 2, 5, 10].find(function (m) { return base * m >= raw * (1 - 1e-9); });
    for (var i = Math.floor(low / step + 1e-9), end = Math.ceil(high / step - 1e-9); i <= end; i++) list.push(i * step);
    return list;
  }

  function build(kind, head, rows) {
    require(head.every(Boolean) && rows.every(function (r) { return r[0]; }));
    var cols = head.length, length = rows.length;
    require(length <= 200 && cols <= 13);
    var uid = 'dm-xchart-' + (++extraChartSeq);
    var parts = [], width = 520, height = 305;

    function text(x, y, value, cls, span, title) {
      var attr = '';
      if (span) {
        var w = 0;
        for (var c of value) w += c.codePointAt(0) > 255 ? 13 : 8;
        if (w > span) attr = ' textLength="' + f(span, 2) + '" lengthAdjust="spacingAndGlyphs"';
      }
      var tip = title ? '<title>' + esc(title) + '</title>' : '';
      parts.push('<text x="' + f(x, 2) + '" y="' + f(y, 2) + '" class="' + (cls || '') + '"' + attr + '>' + tip + esc(value) + '</text>');
    }
    function path(d, cls) { parts.push('<path d="' + d + '" class="' + cls + '"/>'); }
    function line(x, y, a, b, cls) { path('M' + f(x, 4) + ',' + f(y, 4) + ' L' + f(a, 4) + ',' + f(b, 4), cls || 'grid'); }
    function rect(x, y, w, h, cls, radius) {
      parts.push('<rect x="' + f(x, 4) + '" y="' + f(y, 4) + '" width="' + f(w, 4) + '" height="' + f(h, 4) +
        '" rx="' + (radius === undefined ? 4 : radius) + '" class="' + cls + '"/>');
    }
    function circle(x, y, r, cls, title) {
      var tip = title ? '<title>' + esc(title) + '</title>' : '';
      parts.push('<circle cx="' + f(x, 4) + '" cy="' + f(y, 4) + '" r="' + r + '" class="' + cls + '">' + tip + '</circle>');
    }
    function polygon(pts, cls, fill) {
      var coords = pts.map(function (p) { return f(p[0], 4) + ',' + f(p[1], 4); }).join(' ');
      var style = fill ? ' style="--chart-pencil:url(#' + fill + ')"' : '';
      parts.push('<polygon points="' + coords + '" class="' + cls + '"' + style + '/>');
    }
    function legend(labels, colors, y, radar) {
      if (y === undefined) y = 280;
      var step = (width - 32) / labels.length;
      labels.forEach(function (label, i) {
        var x = 16 + i * step, color = colors ? colors[i] : 'c' + i;
        if (radar) line(x, y, x + 17, y, color + ' pen series' + i);
        else rect(x, y - 6, 15, 12, color + ' solid ink', 2);
        text(x + 21, y, label, 'left small', step - 26);
      });
    }

    var labels = rows.map(function (r) { return plain(r[0]); });
    var headers = head.map(plain);

    if (kind === 'venn') {
      require(cols === 2 && length === 3);
      var vv = rows.map(function (r) { return num(r[1]); });
      require(vv[0] + vv[1] + vv[2] > 0);
      circle(200, 138, 120, 'c0 wash outline ink');
      circle(320, 138, 120, 'c1 wash outline ink');
      path('M260 34.08 A120 120 0 0 1 260 241.92 A120 120 0 0 1 260 34.08Z', 'overlap ink');
      [141, 260, 379].forEach(function (x, i) {
        text(x, 124, labels[i], 'small', x === 260 ? 104 : 116);
        text(x, 157, rows[i][1], 'big', 70);
      });
      var vt = sum(rows.map(function (r) { return dec(r[1]); }));
      text(260, 279, headers[1] + ' · ' + dg(vt), 'small', 480);

    } else if (kind === 'mind') {
      require(cols === 3 && length <= 8);
      require(new Set(labels).size === 1 && rows.every(function (r) { return r[1]; }));
      var branches = new Map();
      rows.forEach(function (r) {
        var b = plain(r[1]);
        if (!branches.has(b)) branches.set(b, []);
        if (r[2]) branches.get(b).push(plain(r[2]));
      });
      require(branches.size <= 4 && Array.from(branches.values()).every(function (l) { return l.length <= 2; }));
      var bi = 0;
      branches.forEach(function (leaves, branch) {
        var i = bi++, side = i % 2 ? 1 : -1, x = 260 + 110 * side, y = 77 + 148 * Math.floor(i / 2);
        path('M260 151 Q' + (260 + 48 * side) + ' ' + y + ' ' + x + ' ' + y, 'c' + i + ' pen ink');
        leaves.forEach(function (leaf, j) {
          var yy = y + (leaves.length === 2 ? j * 58 - 29 : 0);
          path('M' + x + ' ' + y + ' Q' + (x + 38 * side) + ' ' + yy + ' ' + (x + 51 * side) + ' ' + yy, 'c' + i + ' pen ink');
          text(x + 91 * side, yy, leaf, 'small', 68);
        });
        rect(x - 40, y - 17, 80, 34, 'c' + i + ' wash ink', 7);
        text(x, y, branch, '', 70);
      });
      rect(199, 129, 122, 44, 'c0 solid topic ink', 12);
      text(260, 151, labels[0], 'topic-label white big', 109);

    } else if (kind === 'heatmap' || kind === 'radar' || kind === 'stack') {
      require(cols >= 2);
      var values = rows.map(function (r) { return r.slice(1).map(function (c) { return num(c); }); });
      if (kind === 'heatmap') {
        require(length <= 24);
        width = Math.max(520, 104 + (cols - 1) * 58);
        height = 96 + length * 43;
        var step = (width - 108) / (cols - 1);
        var top = Math.max.apply(null, values.map(function (r) { return Math.max.apply(null, r); }));
        headers.slice(1).forEach(function (label, j) { text(97 + (j + .5) * step, 22, label, '', step - 6); });
        values.forEach(function (row, i) {
          var y = 36 + i * 43;
          text(87, y + 19, labels[i], 'right', 78);
          row.forEach(function (value, j) {
            var x = 97 + j * step, band = top ? Math.min(4, Math.trunc(value / top * 5)) : 0;
            rect(x, y, step - 4, 38, 'h' + band + ' solid ink');
            text(x + (step - 4) / 2, y + 19, rows[i][j + 1], band >= 3 ? 'white' : '', step - 10);
          });
        });
        if (top) {
          // Every cell shows its value, so the legend only says which end is which.
          var left = width / 2 - 80;
          text(left - 9, height - 24, '0', 'right small');
          for (var b = 0; b < 5; b++) rect(left + b * 32, height - 32, 32, 16, 'h' + b + ' solid', 0);
          text(left + 169, height - 24, g(top, 4), 'left small');
        } else legend(['0'], ['h0'], height - 24);
      } else if (kind === 'radar') {
        require(length >= 3 && length <= 10 && cols >= 2 && cols <= 5);
        require(values.every(function (r) { return r.every(function (v) { return v <= 5; }); }));
        var colors = ['c0', 'c2', 'c1', 'c3'];
        var points = function (scores, radius) {
          radius = radius || 102;
          return scores.map(function (v, i) {
            return [260 + Math.sin(i * 2 * Math.PI / length) * v / 5 * radius,
              153 - Math.cos(i * 2 * Math.PI / length) * v / 5 * radius];
          });
        };
        var fives = labels.map(function () { return 5; });
        for (var level = 1; level <= 5; level++) polygon(points(labels.map(function () { return level; })), 'radar-grid');
        var inner = points(fives), outer = points(fives, 129);
        labels.forEach(function (label, i) {
          line(260, 153, inner[i][0], inner[i][1]);
          text(outer[i][0], outer[i][1], label, 'small', 85);
        });
        for (var j = 0; j < cols - 1; j++) {
          var color = colors[j], pattern = uid + '-pencil-' + j;
          var scores = values.map(function (r) { return r[j]; });
          parts.push('<defs><pattern id="' + pattern + '" width="54" height="24" ' +
            'patternUnits="userSpaceOnUse" patternTransform="rotate(' + [-29, 24, -54, 51][j % 4] + ')">' +
            '<rect width="54" height="24" class="' + color + ' pencil-wash"/>' +
            '<path d="M-2 5Q12 3 27 5T56 5 M-2 17Q12 20 27 17T56 17" ' +
            'class="' + color + ' pencil-stroke"/></pattern></defs>');
          var pts = points(scores);
          polygon(pts, color + ' radar-series series' + j, pattern);
          pts.forEach(function (p, i) {
            circle(p[0], p[1], 3.4, color + ' radar-dot', headers[j + 1] + ' · ' + labels[i] + ': ' + rows[i][j + 1]);
          });
        }
        legend(headers.slice(1), colors, 282, true);
        text(16, 23, '0–5', 'left small');
      } else {
        require(length <= 24 && cols <= 7);
        var stop = Math.max.apply(null, values.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); }));
        require(stop > 0);
        height = 63 + length * 43;
        legend(headers.slice(1), null, 22);
        values.forEach(function (row, i) {
          var x = 100, y = 42 + i * 43;
          text(91, y + 14, labels[i], 'right', 83);
          row.forEach(function (value, j) {
            var w = value / stop * 326;
            if (value) rect(x, y, w, 28, 'c' + j + ' solid ink', 0);
            if (w >= 28) text(x + w / 2, y + 14, rows[i][j + 1], 'white small', w - 6);
            x += w;
          });
          text(x + 7, y + 14, dg(sum(rows[i].slice(1).map(function (c) { return dec(c); }))), 'left small', 78);
        });
      }

    } else if (kind === 'scatter') {
      require(cols === 2);
      var pv = rows.map(function (r) { return [num(r[0], true), num(r[1], true)]; });
      var xs = pv.map(function (p) { return p[0]; }), ys = pv.map(function (p) { return p[1]; });
      var loX = Math.min(0, ...xs), loY = Math.min(0, ...ys);
      var hiX = Math.max(0, ...xs), hiY = Math.max(0, ...ys);
      if (hiX === loX) hiX = 1;
      if (hiY === loY) hiY = 1;
      var across = ticks(loX, hiX), up = ticks(loY, hiY);
      loX = across[0]; hiX = across[across.length - 1]; loY = up[0]; hiY = up[up.length - 1];
      var point = function (x, y) {
        return [74 + (x - loX) / (hiX - loX) * 399, 237 - (y - loY) / (hiY - loY) * 190];
      };
      up.forEach(function (value) {
        var gy = point(loX, value)[1];
        line(74, gy, 473, gy, 'grid dash');
        text(63, gy, g(value, 4), 'right small', 58);
      });
      across.forEach(function (value) { text(point(value, loY)[0], 254, g(value, 4), 'small', 60); });
      var o = point(0, 0);
      line(74, o[1], 473, o[1], 'c0 pen axis');
      line(o[0], 47, o[0], 237, 'c0 pen axis');
      text(74, 21, headers[1], 'left small', 415);
      text(273, 283, headers[0], 'small', 420);
      pv.forEach(function (p, i) {
        var q = point(p[0], p[1]);
        circle(q[0], q[1], 5.5, 'c0 scatter-dot ink', rows[i][0] + ', ' + rows[i][1]);
      });

    } else if (kind === 'waterfall') {
      require(cols === 2 && length >= 2 && length <= 16);
      var ds = rows.map(function (r) { return dec(r[1], true); });
      var S = Math.max.apply(null, ds.map(function (d) { return d.s; }));
      var wv = ds.map(function (d) { return scale(d, S); });
      var running = [wv[0]];
      for (var m = 1; m < length; m++) running.push(running[m - 1] + wv[m]);
      var low = running.reduce(function (a, b) { return b < a ? b : a; }, 0n);
      var high = running.reduce(function (a, b) { return b > a ? b : a; }, 0n);
      var span = toNum({ i: high - low, s: S }) || 1, lowN = toNum({ i: low, s: S });
      var wstep = 69;
      width = Math.max(width, 30 + wstep * (length + 1));
      var start = (width - wstep * (length + 1)) / 2;
      var Y = function (v) { return 236 - (toNum({ i: v, s: S }) - lowN) / span * 178; };
      line(16, Y(0n), width - 16, Y(0n));
      var bars = running.map(function (b, i) { return [i ? running[i - 1] : 0n, b]; });
      bars.push([0n, running[length - 1]]);
      var korean = /[\uac00-\ud7a3]/.test(labels.join(''));
      bars.forEach(function (ab, i) {
        var a = ab[0], b = ab[1], x = start + i * wstep, total = i === 0 || i === length;
        var color = total ? 'c0' : wv[i] >= 0n ? 'c1' : 'c3';
        if (i < length) line(x + 49, Y(b), x + wstep, Y(b), 'grid dash');
        if (a === b) line(x, Y(a), x + 49, Y(a), color + ' pen axis');
        else rect(x, Math.min(Y(a), Y(b)), 49, Math.abs(Y(a) - Y(b)), color + ' solid ink', 1);
        var value = i === length ? df({ i: b, s: S }) : rows[i][1];
        if (!total && wv[i] > 0n && value[0] !== '+') value = '+' + value;
        text(x + 24.5, Math.min(Y(a), Y(b)) - 13, value, '', 63);
        text(x + 24.5, 254, i === length ? (korean ? '\ud569\uacc4' : 'Total') : labels[i], 'small', 64);
      });
      text(width / 2, 283, headers[1], 'small', width - 28);

    } else if (kind === 'pyramid') {
      require(cols === 2 && length >= 2 && length <= 8 && rows.every(function (r) { return r[1]; }));
      height = 40 + length * 51;
      rows.map(function (r, i) { return [labels[i], r]; }).reverse().forEach(function (lr, i) {
        var y = 18 + i * 51, left = 17 + i * 139 / length, right = 17 + (i + .9) * 139 / length;
        var color = 'c' + (i % 4);
        polygon([[166 - left, y], [166 + left, y], [166 + right, y + 46], [166 - right, y + 46]],
          color + ' ' + (i < 2 ? 'solid' : 'wash') + ' ink');
        text(166, y + 25, lr[0], i < 2 ? 'white' : '', left + right - 6);
        var anchor = 166 + (left + right) / 2 + 6;
        line(anchor, y + 24, 333, y + 24, 'grid dash');
        text(345, y + 24, plain(lr[1][1]), 'left', 163);
      });

    } else if (kind === 'cycle') {
      require(cols === 2 && length >= 3 && length <= 8);
      var center = new Set(rows.filter(function (r) { return r[1]; }).map(function (r) { return plain(r[1]); }));
      require(center.size <= 1);
      var rx = 160, ry = 101, nodeW = length <= 5 ? 100 : 86, gap = length <= 5 ? .30 : .32;
      var angles = labels.map(function (_, i) { return i * 2 * Math.PI / length; });
      var at = function (t) { return [260 + rx * Math.sin(t), 151 - ry * Math.cos(t)]; };
      angles.forEach(function (angle) {
        var end = angle + 2 * Math.PI / length - gap, s = at(angle + gap), e = at(end);
        path('M' + f(s[0], 2) + ',' + f(s[1], 2) + ' A' + rx + ',' + ry + ' 0 0 1 ' + f(e[0], 2) + ',' + f(e[1], 2), 'c0 pen ink');
        var dir = Math.atan2(ry * Math.sin(end), rx * Math.cos(end));
        [-.48, .48].forEach(function (dl) {
          line(e[0], e[1], e[0] - 9 * Math.cos(dir + dl), e[1] - 9 * Math.sin(dir + dl), 'c0 pen ink');
        });
      });
      angles.forEach(function (angle, i) {
        var p = at(angle);
        rect(p[0] - nodeW / 2, p[1] - 19, nodeW, 38, 'c' + (i % 4) + ' wash ink', 19);
        text(p[0], p[1], labels[i], '', nodeW - 10);
      });
      if (center.size) text(260, 151, Array.from(center)[0], 'big', 179);
    }

    var desc = [head].concat(rows).map(function (r) { return r.map(plain).join(' · '); }).join('\n');
    var defs = '', ink = '';
    if (kind !== 'radar') {
      ink = '--chart-ink:url(#' + uid + '-ink)';
      defs = '<defs><filter id="' + uid + '-ink" x="-20%" y="-30%" width="140%" height="160%">' +
        '<feTurbulence type="fractalNoise" baseFrequency=".036 .06" numOctaves="2" seed="22" result="grain"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="grain" scale="3.4" xChannelSelector="R" yChannelSelector="G"/>' +
        '</filter></defs>';
    }
    var title = kind[0].toUpperCase() + kind.slice(1);
    return '<div class="chart-scroll"><svg class="dm-chart" viewBox="0 0 ' + width + ' ' + height + '" ' +
      'style="' + ink + '" role="img" aria-labelledby="' + uid + '-title" aria-describedby="' + uid + '-data">' +
      '<title id="' + uid + '-title">' + esc(title) + ' · ' + esc(headers.join(' · ')) + '</title>' +
      '<desc id="' + uid + '-data">' + esc(desc) + '</desc>' + defs + parts.join('') + '</svg></div>';
  }
}


  // Same rule as NUMBER in render.py.
  const NUMBER = /^[^\s\d]{0,2}\d[\d.,:\/%~-]{0,11}[^\s\d]{0,3}$/;
  // A cell that starts with ○ △ × gets a drawn sign, so all three share one size.
  function signed(value) {
    const text = value.trim();
    if (!/^[○△×](?:\s|$)/.test(text)) return inline(value);
    return '<span class="sign ' + { '○': 'circle', '△': 'triangle', '×': 'cross' }[text[0]] + '">' + text[0] + '</span>' + inline(text.slice(1));
  }
  // Nested steps for a tree. The dots in the first column give the depth.
  function branches(rows) {
    const depth = rows.map(row => row[0].split('.').length - 1);
    let i = 0;
    function nest(above) {
      let out = '';
      while (i < rows.length && depth[i] > above) {
        const [id, name] = rows[i], inner = nest(depth[i++]);
        out += '<div class="tnode"><span class="tname"><b>' + inline(id) + '</b>' + inline(name) + '</span>' + (inner && '<div class="tkids">' + inner + '</div>') + '</div>';
      }
      return out;
    }
    return '<div class="vtree">' + nest(-1) + '</div>';
  }
  function grid(kind, head, rows) {
    const tr = (row, tag) => '<tr>' + row.map((value, i) => {
      let attr = '';
      if (tag === 'td' && i === 1 && (kind === 'tree' || kind === 'wbs')) {
        const depth = Math.min(5, row[0].split('.').length - 1);
        attr = ' style="padding-left:' + (depth + .5) + 'em"';
      }
      if (tag === 'td' && i && kind === 'gantt' && value === 'x') attr = ' class="slot"';
      if (!attr && NUMBER.test(value.trim().replace(/⟦(?:(?:mint|blue|pink):)?|[⟧⟪⟫*]/g, ''))) attr = ' class="num"';
      return '<' + tag + attr + '>' + signed(value) + '</' + tag + '>';
    }).join('') + '</tr>';
    return '<table><tbody>' + tr(head, 'th') + rows.map(row => tr(row, 'td')).join('') + '</tbody></table>';
  }

  function plot(kind, rows) {
    const values = rows.map(row => num(row[1]));
    if (!values.every(v => Number.isFinite(v) && v <= 1e15)) return null;
    const top = values.reduce((a,b) => Math.max(a,b), 0) || 1;
    if (kind === 'progress' || kind === 'bar') {
      const progress = kind === 'progress';
      if (progress && top > 100) return null;
      // Every value takes the same room, so equal tracks keep the bar lengths comparable.
      const wide = progress ? '' : ' style="min-width:' + (Math.max(...rows.map(r => r[1].length)) * .6).toFixed(1) + 'em"';
      return '<div>' + rows.map(([key,value], i) => {
        const width = (values[i] / (progress ? 100 : top) * 100).toFixed(6);
        return '<div class="vrow"><span>' + inline(key) + '</span><div class="track"><i style="width:' +
          width + '%"></i></div><b' + wide + '>' + value + (progress ? '%' : '') + '</b></div>';
      }).join('') + '</div>';
    }
    if (kind === 'line') {
      if (rows.length < 2) return null;
      const xy = values.map((v,i) => [((i+.5)*100/rows.length).toFixed(4),(96-v/top*90).toFixed(4)]);
      const dots = xy.map(([x,y]) => '<ellipse cx="'+x+'" cy="'+y+'" rx="1" ry="3.7" fill="var(--paper)" stroke-width="2" vector-effect="non-scaling-stroke"/>').join('');
      const labels = rows.map(([key,value]) => '<span>'+inline(key)+'<br><b>'+value+'</b></span>').join('');
      return '<div class="vscroll"><div style="min-width:'+rows.length*34+'px"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline vector-effect="non-scaling-stroke" points="'+xy.join(' ')+'"/><g class="sketch"><path d="M.5 1Q.1 45 1 98Q46 97 99 98" stroke="#657788" stroke-width="1.6" vector-effect="non-scaling-stroke"/>'+dots+'</g></svg><div class="vlabels">'+labels+'</div></div></div>';
    }
    const total = values.reduce((a,b)=>a+b,0);
    if (!total || rows.length < 2 || rows.length > 6) return null;
    const colors = ['#3565ac','#138274','#dc913a','#85529a','#bf5064','#607688'];
    let start = 0;
    const stops = values.map((v,i) => {
      const end = start+100*v/total;
      const stop = colors[i]+' '+start+'% '+end+'%';
      start = end;
      return stop;
    });
    const keys = rows.map(([key,value],i) => '<div class="vrow"><i style="background:'+colors[i]+'"></i><span>'+inline(key)+'</span><b>'+value+'</b></div>').join('');
    return '<div class="don"><div aria-hidden="true" style="background:conic-gradient('+stops.join(',')+')"></div><div>'+keys+'</div></div>';
  }

  // Browser port of flowchart.py. Uses esc() and inline() from the enclosing runtime. Returns null for an invalid table.
function flowchart(kind, rows) {
  const LEFT = 30, WIDE = 164, SIDE = 240; // main column, its width, side column
  const fmt = v => String(Math.floor(v * 10 + .5) / 10);
  const p = (...n) => n.map(fmt).join(' ');
  const plain = v => inline(v).replace(/<[^>]*>/g, '').replace(/&(lt|gt|quot|#39|#x27|amp);/g,
    (_, n) => ({ lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", amp: '&' })[n]).trim();

  function parse() {
    const ids = rows.map(r => plain(r[0]));
    if (rows.length < 2 || rows.length > 20 || new Set(ids).size !== ids.length || rows.some((r, i) => !ids[i] || !r[1])) return null;
    const steps = [];
    for (const [i, row] of rows.entries()) {
      const outs = [];
      for (const part of plain(row[2]).split(/\s*[,/]\s*/).filter(Boolean)) {
        const m = part.match(/^(?:(.+?)\s*(?:→|->|:)\s*)?(\S+)$/), t = m ? ids.indexOf(m[2]) : -1;
        if (t < 0 || t === i) return null;
        outs.push([m[1] || '', t]);
      }
      if (outs.length > 1 && !outs.every(o => o[0]) || new Set(outs.map(o => o[1])).size !== outs.length) return null;
      steps.push([plain(row[1]), outs]);
    }
    return { ids, steps };
  }

  const size = text => [...text].reduce((n, c) => n + (c.codePointAt(0) > 255 ? 14 : c === ' ' ? 5 : 8), 0);
  function wrap(text, room, tight) {
    if (size(text) <= room) return [text];
    const lines = [''];
    for (const word of text.split(/\s+/)) {
      if (size(word) > tight) return null;
      const joined = (lines[lines.length - 1] + ' ' + word).trim();
      if (size(joined) <= tight) lines[lines.length - 1] = joined;
      else lines.push(word);
    }
    return lines.length <= 3 ? lines : null;
  }

  // Place steps on a main column with at most one side step per row, or return null.
  function plan(steps) {
    const into = steps.map((_, i) => steps.reduce((n, s) => n + s[1].filter(o => o[1] === i).length, 0));
    function done(spine, sides, left) {
      const side = Object.entries(sides).map(([r, s]) => [+r, s]);
      if (spine.length + side.length !== steps.length || spine.length > 7) return null;
      const lanes = left.map(l => [l[0], spine.indexOf(l[2])]);
      if (lanes.some(l => l[1] < 0)) return null;
      for (const [n, [a, b]] of lanes.entries()) for (const [c, d] of lanes.slice(0, n)) {
        const joined = b === d && (a > b) === (c > d);
        if (!joined && Math.max(Math.min(a, b), Math.min(c, d)) <= Math.min(Math.max(a, b), Math.max(c, d))) return null;
      }
      const ends = [];
      for (const [r, s] of side) if (steps[s][1].length) {
        const t = spine.indexOf(steps[s][1][0][1]);
        if (t < 0) return null;
        ends.push([r, t]);
      }
      for (const [r, t] of ends) {
        if (side.some(([k]) => t > r ? k > r && k < t : k >= t && k < r)) return null;
        if (t < r && ends.some(([a, b]) => a < t && t < b)) return null;
      }
      return { spine, sides, left, ends };
    }
    function walk(spine, sides, left) {
      const row = spine.length - 1, placed = spine.concat(Object.values(sides)), outs = steps[spine[row]][1];
      if (outs.length < 2) {
        if (!outs.length) return done(spine, sides, left);
        const [label, t] = outs[0];
        return placed.includes(t) ? done(spine, sides, left.concat([[row, label, t]])) : walk(spine.concat(t), sides, left);
      }
      const choices = [];
      outs.forEach(([, down], i) => {
        if (placed.includes(down)) return;
        const rest = outs.filter((_, j) => j !== i);
        for (const side of [null, ...rest]) {
          const others = rest.filter(o => o !== side);
          if (others.length > 1) continue;
          let score = 0;
          if (side) {
            const after = steps[side[1]][1];
            if (placed.includes(side[1]) || into[side[1]] !== 1 || after.length > 1) continue;
            score = !after.length ? 2 : after[0][1] === down ? 4 : placed.includes(after[0][1]) ? 3 : 1;
          }
          choices.push({ score, down, side, others });
        }
      });
      choices.sort((a, b) => b.score - a.score);
      for (const { down, side, others } of choices) {
        const found = walk(spine.concat(down), side ? { ...sides, [row]: side[1] } : sides, left.concat(others.map(o => [row, ...o])));
        if (found) return found;
      }
      return null;
    }
    return walk([0], {}, []);
  }

  // SVG with a pen version and a ruled version, or null when it would not fit a phone.
  function draw(steps, summary) {
    const found = plan(steps);
    if (!found) return null;
    const { spine, sides, left, ends } = found;
    const x = Object.keys(sides).length ? LEFT : 84, m = x + WIDE / 2, edge = x + WIDE;
    const pen = [], rule = [], words = [];
    const path = (to, d, cls = 'fl') => to.push('<path class="' + cls + '" d="' + d + '"/>');
    const text = (px, y, value, cls, anchor = 'middle') => words.push('<text x="' + fmt(px) + '" y="' + fmt(y) + '" text-anchor="' + anchor + '"' +
      (cls ? ' class=' + cls : '') + '>' + esc(value) + '</text>');
    const lines = (px, cy, values) => values.forEach((v, i) => text(px, cy + (i - (values.length - 1) / 2) * 21, v));
    function head(to, px, y, way) {
      const [a, b, c, d] = { d: [-6, -7, 5, -8], r: [-8, -5, -7, 6], l: [8, -6, 7, 5], u: [-5, 8, 6, 7] }[way];
      path(to, to === pen ? `M${p(px + a, y + b)}Q${p(px + a * .4, y + b * .3)} ${p(px, y)}Q${p(px + c * .3, y + d * .5)} ${p(px + c, y + d)}`
        : `M${p(px + a, y + b)}L${p(px, y)}L${p(px + c, y + d)}`);
    }
    function heads(px, y, way) { head(pen, px, y, way); head(rule, px, y, way); }
    function box(bx, y, w, h, tone) {
      const a = bx + w, b = y + h;
      const d = `M${p(bx + 13, y + 2)}Q${p(bx + w * .5, y - 3)} ${p(a - 14, y + 1)}Q${p(a + 2, y + 1)} ${p(a - 1, y + 15)}` +
        `Q${p(a + 2, y + h * .6)} ${p(a - 2, b - 12)}Q${p(a - 2, b + 1)} ${p(a - 17, b - 1)}` +
        `Q${p(bx + w * .45, b + 3)} ${p(bx + 14, b)}Q${p(bx - 1, b + 1)} ${p(bx + 1, b - 14)}` +
        `Q${p(bx - 2, y + h * .5)} ${p(bx + 1, y + 13)}Q${p(bx + 1, y + 1)} ${p(bx + 17, y + 1)}`;
      path(pen, d, tone);
      path(pen, d);
      rule.push('<rect class="' + tone + '" x="' + fmt(bx) + '" y="' + fmt(y) + '" width="' + fmt(w) + '" height="' + fmt(h) + '" rx="7"/>');
    }
    function ask(y, h) {
      const a = edge, b = y + h, c = y + h / 2;
      path(pen, `M${p(x + 3, c)}C${p(x + 4, y + 4)} ${p(x + 42, y - 1)} ${p(m, y)}S${p(a, y + 5)} ${p(a, c)}` +
        `S${p(a - 34, b + 1)} ${p(m, b)}S${p(x + 2, b - 3)} ${p(x + 3, c)}Z`, 'fq');
      path(pen, `M${p(x + 24, y + 7)}C${p(x + 58, y - 4)} ${p(a - 34, y - 3)} ${p(a - 10, y + 11)}` +
        `C${p(a + 8, c - 2)} ${p(a - 8, b - 5)} ${p(a - 44, b - 1)}C${p(m - 10, b + 4)} ${p(x + 22, b + 2)} ${p(x + 6, b - 13)}` +
        `C${p(x - 8, c - 3)} ${p(x + 16, y + 4)} ${p(x + 48, y + 3)}`);
      path(rule, `M${p(x + 16, y)}H${fmt(a - 16)}L${p(a, c)}L${p(a - 16, b)}H${fmt(x + 16)}L${p(x, c)}Z`, 'fq fo');
    }

    // Sizes first, so every line knows where the next step really starts.
    let y = 8;
    const at = [], crowded = r => ends.some(e => e[0] === r && (e[1] === r || e[1] in sides)); // a return line shares the gap below
    for (const [r, s] of spine.entries()) {
      const [name, outs] = steps[s], question = outs.length > 1;
      const label = question ? wrap(name, 126, 112) : wrap(name, 144, 144);
      const beside = r in sides ? wrap(steps[sides[r]][0], 72, 72) : [];
      const down = r + 1 < spine.length ? outs.find(o => o[1] === spine[r + 1])[0] : '';
      if (!label || !beside || size(down) > (crowded(r) ? 35 : 90)) return null;
      const h = (question ? 34 : 24) + 20 * label.length, sh = beside.length ? 18 + 20 * beside.length : 0;
      const mid = y + Math.max(h, sh) / 2;
      at.push({ top: mid - h / 2, mid, bottom: mid + h / 2, half: sh / 2, label, beside, down });
      y += Math.max(h, sh) + (down ? 48 : 32);
    }
    const height = y - 22;
    if (height > 720) return null;

    for (const [r, { top, mid, bottom, half, label, beside, down }] of at.entries()) {
      const outs = steps[spine[r]][1];
      if (outs.length > 1) ask(top, bottom - top);
      else box(x, top, WIDE, bottom - top, outs.length ? 'fs' : 'fe');
      lines(m, mid, label);
      if (beside.length) {
        const word = outs.find(o => o[1] === sides[r])[0];
        if (size(word) > 46) return null;
        box(SIDE, mid - half, 88, half * 2, 'fe');
        lines(284, mid, beside);
        path(pen, `M${p(edge + 5, mid + 1)}Q${p(edge + 20, mid - 4)} ${p(236, mid)}`);
        path(rule, `M${p(edge + 2, mid)}H236`);
        heads(236, mid, 'r');
        text(edge + 22, mid - 15, word, 'fw');
      }
      if (r + 1 < at.length) {
        const a = bottom + 3, e = at[r + 1].top - 4;
        path(pen, `M${p(m - 1, a)}Q${p(m + (r % 2 ? 4 : -4), (a + e) / 2)} ${p(m, e)}`);
        path(rule, `M${p(m, a)}V${fmt(e)}`);
        heads(m, e, 'd');
        if (down) text(m + 11, a + 20, down, 'fw', 'start');
      }
    }
    for (const [r, word, target] of left) {
      const a = at[r].mid, b = at[spine.indexOf(target)].mid, d = a - b, s = d > 0 ? 1 : -1;
      if (size(word) > 90) return null;
      path(pen, `M${p(x - 3, a + 1)}C${p(x - 28, a - 15 * s)} ${p(x - 26, a - d * .3)} ${p(x - 24, a - d * .51)}` +
        `C${p(x - 23, b + d * .25)} ${p(x - 26, b + 10 * s)} ${p(x - 4, b)}`);
      path(rule, `M${p(x - 2, a)}H${fmt(x - 13)}Q${p(x - 21, a)} ${p(x - 21, a - 8 * s)}V${fmt(b + 8 * s)}Q${p(x - 21, b)} ${p(x - 13, b)}H${fmt(x - 4)}`);
      heads(x - 4, b, 'r');
      if (word) text(x - 16, at[r].bottom + 15, word, 'fw', 'start');
    }
    for (const [r, t] of ends) {
      const low = at[r].mid + at[r].half + 4, high = at[r].mid - at[r].half - 4, b = at[t].mid, turn = edge - 30;
      if (t === r) {
        const e = at[r].bottom;
        path(pen, `M${p(284, low)}C${p(282, low + 30)} ${p(turn + 10, low + 38)} ${p(turn, e)}`);
        path(rule, `M${p(284, low)}V${fmt(e + 12)}Q${p(284, e + 20)} ${p(276, e + 20)}H${fmt(turn + 8)}Q${p(turn, e + 20)} ${p(turn, e + 12)}V${fmt(e + 4)}`);
        head(pen, turn, e, 'u'); head(rule, turn, e + 4, 'u');
      } else if (t > r && t in sides) {
        const e = at[t].top;
        path(pen, `M${p(285, low)}C${p(284, e - 14)} ${p(turn + 6, e - 34)} ${p(turn, e + 1)}`);
        path(rule, `M${p(284, low)}V${fmt(e - 28)}Q${p(284, e - 20)} ${p(276, e - 20)}H${fmt(turn + 8)}Q${p(turn, e - 20)} ${p(turn, e - 12)}V${fmt(e - 4)}`);
        head(pen, turn, e + 1, 'd'); head(rule, turn, e - 4, 'd');
      } else {
        const a = t > r ? low : high, s = t > r ? 1 : -1;
        path(pen, `M${p(285, a)}C${p(290, a + (b - a) * .66)} ${p(262, b + 2 * s)} ${p(edge + 5, b - s)}`);
        path(rule, `M${p(284, a)}V${fmt(b - 8 * s)}Q${p(284, b)} ${p(276, b)}H${fmt(edge + 5)}`);
        head(pen, edge + 5, b - s, 'l'); head(rule, edge + 5, b, 'l');
      }
    }
    return '<svg role="img" aria-label="' + esc(summary) + '" viewBox="0 0 332 ' + fmt(height) + '"><g class="fpen">' + pen.join('') + '</g><g class="frule">' +
      rule.join('') + '</g>' + words.join('') + '</svg>';
  }

  const parsed = parse();
  if (!parsed) return null;
  const { ids, steps } = parsed, last = steps.length - 1;
  const end = steps.some(s => /[가-힣]/.test(s[0])) ? '끝' : 'End';
  const summary = steps.map(([name, outs], i) => ids[i] + ' ' + name + outs.map(([label, t]) => ' (' + (label ? label + ' ' : '') + '→ ' + ids[t] + ')').join('')).join(', ');
  const items = steps.map(([, outs], i) => {
    let exits = '';
    if (outs.length > 1 || outs.length && outs[0][1] !== i + 1)
      exits = outs.map(([label, t]) => '<div><b>' + esc(label) + '</b><span>' + (t > i ? '↓' : '↑') + ' ' + esc(ids[t]) + ' ' + inline(rows[t][1]) + '</span></div>').join('');
    else if (!outs.length && i < last) exits = '<div><b></b><span>' + end + '</span></div>';
    return '<div class="' + (outs.length > 1 ? 'fq' : outs.length ? 'fs' : 'fe') + '"><b>' + inline(rows[i][0]) + '</b><strong>' + inline(rows[i][1]) + '</strong>' + exits + '</div>';
  }).join('');
  const chart = kind === 'flowlist' ? null : draw(steps, summary);
  return (chart ? '<div class="fmap">' + chart + '</div>' : '') + '<div class="flist">' + items + '</div>';
}

  function visual(kind, head, rows) {
    if (/^flow/.test(kind) && head.length === 3) return flowchart(kind,rows);
    // A long tree stays a table, which can continue on the next page.
    if (kind === 'tree' && head.length === 2 && rows.length <= 16) return branches(rows);
    if (['matrix','compare','gantt','wbs','tree'].includes(kind))
      return '<div class="vscroll">'+grid(kind,head,rows)+'</div>';
    if (!['bar','progress','line','donut','timeline','kanban','check','kpi','flow'].includes(kind))
      return extraChart(kind,head,rows);
    if (head.length !== 2) return null;
    const caption = '<div class="vcap">'+head.map(inline).join(' · ')+'</div>';
    if (['bar','progress','line','donut'].includes(kind)) {
      const chart = plot(kind,rows);
      return chart && caption + chart;
    }
    if (kind === 'kanban') {
      const lanes = new Map();
      for (const [key,value] of rows) {
        if (!lanes.has(key)) lanes.set(key,[]);
        lanes.get(key).push('<div>'+inline(value)+'</div>');
      }
      return caption+'<div class="lanes">'+Array.from(lanes,([key,items])=>'<div><b>'+inline(key)+'</b>'+items.join('')+'</div>').join('')+'</div>';
    }
    const items = rows.map(([key,value]) => {
      const grade = kind === 'check' && /^[○△×―]/.test(value) ? ' class="grade"' : '';
      const sign = grade && {'○':'circle','△':'triangle','×':'cross'}[value[0]];
      const text = sign ? '<span class="sign '+sign+'">'+value[0]+'</span>'+inline(value.slice(1)) : inline(value);
      return '<div><span>'+inline(key)+'</span><b'+grade+'>'+text+'</b></div>';
    });
    return caption+'<div class="v'+kind+'">'+items.join('')+'</div>';
  }

  function table(lines, kind) {
    const head = cells(lines[0]);
    const separator = lines[1] && cells(lines[1]);
    const valid = separator && separator.length === head.length && separator.every(c => /^:?-+:?$/.test(c));
    const rows = lines.slice(valid ? 2 : 1).map(cells);
    if (kind && valid && head.length >= 2 && rows.length && rows.every(r => r.length === head.length)) {
      const html = visual(kind,head,rows);
      if (html) return '<div class="viz '+kind+'">'+html+'</div>';
    }
    return grid(null,head,rows);
  }
  // A code fence inside a list item is indented. Move it to the margin, without touching text inside another fence.
  var FENCE = /^```[^\n]*\n[\s\S]*?^```[ \t]*$|^([ \t]+)(```[^\n`]*\n[\s\S]*?^[ \t]*```)[ \t]*$/gm;
  function dedent(md) {
    return md.replace(FENCE, function (all, pad, body) {
      return pad ? body.replace(new RegExp('^[ \\t]{1,' + pad.length + '}', 'gm'), '') : all;
    });
  }
  function render(md, kind) {
    var lines = dedent(md.replace(/\r/g, '')).split('\n'), out = [], i = 0, chart = null;
    while (i < lines.length) {
      var l = lines[i];
      var m = l.trim().match(/^<!--dm:(\w+)-->$/);
      if (m) { chart = m[1]; i++; continue; }
      if (chart && !l.trim()) { i++; continue; }
      if (!/^\s*\|/.test(l)) chart = null;
      if (/^```/.test(l)) {
        var buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++; out.push('<pre class="code">' + esc(buf.join('\n')) + '</pre>'); continue;
      }
      if (/^\s*\|/.test(l)) {
        var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
        /* 빈 줄 없이 이어 붙은 표 방어: 중간에 구분선(|---|)이 다시 나오면 그 앞 줄부터 새 표로 나눈다 */
        var SEP = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/, start = 0;
        for (var j = 2; j < rows.length; j++) {
          if (SEP.test(rows[j]) && j - 1 > start) { out.push(table(rows.slice(start, j - 1), chart)); chart = null; start = j - 1; }
        }
        out.push(table(rows.slice(start), chart)); chart = null; continue;
      }
      chart = null;
      var dir = l.trim().match(/^<!--(landscape|portrait)-->$/);
      if (dir) { out.push('<template data-direction="' + dir[1] + '"></template>'); i++; continue; }
      if (/^# /.test(l)) out.push('<h1><span>' + inline(l.slice(2)) + '</span></h1>');
      else if (/^## /.test(l)) out.push('<h2>' + inline(kind === 'memo' ? l.slice(3) : l.slice(3).replace(/^\d{1,2}[.)]\s+/, '')) + '</h2>');
      else if (/^#{3,4} /.test(l)) {
        var lv = l.indexOf(' '), title = l.slice(lv + 1), lab = title.match(/^([a-z](?:-\d+|[.)])?|\d+(?:\.\d+)+|[①-⑳]) +/), badge = '';
        if (lab) { badge = '<span class="index">' + lab[1] + '</span>'; title = title.slice(lab[0].length); }
        out.push('<h' + lv + '>' + badge + '<span>' + inline(title) + '</span></h' + lv + '>');
      }
      else if (/^ {0,3}-{3,}\s*$/.test(l)) out.push('<hr>');
      else if (/^>\s?/.test(l)) { if (l.slice(1).trim()) out.push('<blockquote>' + inline(l.slice(1).trim()) + '</blockquote>'); }
      else if (ITEM.test(l)) out.push(item(l.match(ITEM)));
      else if (l.trim()) out.push('<p>' + inline(l.trim()) + '</p>');
      i++;
    }
    return out.join('');
  }
  // Phones and Macs have no Korean hand font. An HTML file carries one (handfont.py). In a chat it comes from beside this script.
  var sheet;
  function hand(root, redraw) {
    if (!/^https?:/.test(SRC || '') || !document.fonts || !document.fonts.load) return;
    var pen = document.createElement('canvas').getContext('2d');
    function width(font) { pen.font = '40px ' + font; return pen.measureText('가나다라').width; }
    if (width('"휴먼편지체",monospace') !== width('monospace')) return;
    sheet = sheet || new Promise(function (done, fail) {
      var link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = new URL('hand.css', SRC).href; link.onload = done; link.onerror = fail;
      document.head.appendChild(link);
    });
    sheet.then(function () { return document.fonts.load('22px "DM Hand"', root.textContent); }).then(redraw, function () {});
  }
  // Turn sheets by sliding sideways on a touch screen. The paper follows the finger.
  // turn(step) shows the neighbouring sheet and returns false at either end.
  function swipeSheets(art, turn) {
    var x = 0, y = 0, dx = 0, axis = '', page = null;
    function slides(node) {
      // A wide table or code block that scrolls sideways keeps the gesture for itself.
      for (; node && node !== art; node = node.parentElement)
        if (node.scrollWidth > node.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(node).overflowX)) return true;
      return false;
    }
    function drop() {
      if (page) { page.style.transform = ''; page.style.transition = ''; }
      art.classList.remove('dm-slide');
      page = null; axis = '';
    }
    art.addEventListener('touchstart', function (e) {
      drop();
      var t = e.touches[0], zoomed = window.visualViewport && visualViewport.scale > 1.05;
      if (e.touches.length > 1 || zoomed || !art.classList.contains('dm-paged') || !e.target.closest('.sheet') || slides(e.target)) return;
      // The screen edges belong to the phone's own back gesture.
      if (t.clientX < 20 || t.clientX > innerWidth - 20) return;
      page = art.querySelector(':scope>.sheet.dm-on'); x = t.clientX; y = t.clientY; dx = 0;
    }, { passive: true });
    art.addEventListener('touchmove', function (e) {
      if (!page) return;
      if (e.touches.length > 1) return drop();
      dx = e.touches[0].clientX - x;
      var dy = e.touches[0].clientY - y;
      if (!axis) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return;
        if (Math.abs(dx) < Math.abs(dy) * 1.3 || String(getSelection())) return drop();
        axis = 'x'; art.classList.add('dm-slide');
      }
      if (e.cancelable) e.preventDefault();
      var end = dx < 0 ? !page.nextElementSibling || !page.nextElementSibling.matches('.sheet') : !page.previousElementSibling || !page.previousElementSibling.matches('.sheet');
      page.style.transform = 'translateX(' + (end ? dx / 4 : dx) + 'px)';
    }, { passive: false });
    art.addEventListener('touchend', function () {
      if (!axis) return drop();
      var old = page, step = dx < 0 ? 1 : -1, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
      if (Math.abs(dx) > Math.min(70, art.clientWidth / 5) && turn(step)) {
        old.style.transform = '';
        page = art.querySelector(':scope>.sheet.dm-on');
        page.style.transform = 'translateX(' + step * 60 + 'px)';
        // Start the next sheet at its top, as when turning real paper.
        dmReveal(art);
      }
      if (still) return drop();
      var now = page; axis = '';
      now.offsetWidth;
      now.style.transition = 'transform .18s ease-out'; now.style.transform = 'none';
      setTimeout(function () { if (page === now) drop(); }, 200);
    });
    art.addEventListener('touchcancel', drop);
  }

  // Split the single sheet into pages, scoped to this widget's article. Re-run after fonts load and on width change.
  function fitMemo(div) {
    var width = 0;
    function fit() { width = div.clientWidth; dmUnbox(div); dmFit(div); dmArrows(div); }
    dmFigures(div); fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    hand(div, fit);
    if (window.ResizeObserver) new ResizeObserver(function () { if (div.clientWidth !== width) fit(); }).observe(div);
  }
  // Bring the top of a sheet back when it is out of sight. The observer also sees what the chat around this frame cuts off.
  function dmReveal(node) {
    if (!window.IntersectionObserver) return;
    new IntersectionObserver(function (seen, io) {
      io.disconnect();
      if (!seen[0].isIntersecting || seen[0].intersectionRect.top > seen[0].boundingClientRect.top + 1) node.scrollIntoView();
    }).observe(node);
  }
  function layoutSheets(art, kind) {
    var items = [].slice.call(art.querySelector('.paper').children, 1), width = 0, timer, cur = 0, open = false, tall = 0;
    var ko = /[가-힣]/.test(art.textContent);
    var nav = document.createElement('nav');
    nav.className = 'dm-pager'; nav.hidden = true;
    nav.innerHTML = '<div><button type="button" data-go="-1" aria-label="' + (ko ? '이전 쪽' : 'Previous page') + '">‹</button><output></output>' +
      '<button type="button" data-go="1" aria-label="' + (ko ? '다음 쪽' : 'Next page') + '">›</button></div><div><button type="button" data-all aria-pressed="false"></button></div>';
    art.append(nav);
    function show() {
      var sheets = art.querySelectorAll(':scope>.sheet'), n = sheets.length, paged = n >= 2 && !open;
      nav.hidden = n < 2;
      art.classList.toggle('dm-paged', paged);
      cur = Math.max(0, Math.min(cur, n - 1));
      for (var i = 0; i < n; i++) sheets[i].classList.toggle('dm-on', i === cur);
      // A shorter sheet (landscape, last page) sits in the middle of the reserved space. Narrow screens reserve none.
      if (paged && !dmPhone()) sheets[cur].style.marginBlock = Math.max(0, (tall - sheets[cur].offsetHeight) / 2) + 'px';
      nav.querySelector('output').textContent = (cur + 1) + ' / ' + n;
      nav.firstChild.hidden = !paged;
      nav.querySelector('[data-go="-1"]').disabled = cur === 0;
      nav.querySelector('[data-go="1"]').disabled = cur === n - 1;
      var all = nav.querySelector('[data-all]');
      all.setAttribute('aria-pressed', String(open));
      // A phone shows only the first word, so the page buttons can stay in the middle.
      all.innerHTML = open ? (ko ? '한 장씩 보기' : 'Page view') : (ko ? '전체<span> 펼치기</span>' : 'Show all');
      all.setAttribute('aria-label', all.textContent);
    }
    function lay() {
      width = art.clientWidth;
      art.classList.remove('dm-paged'); art.style.minHeight = '';
      try { dmPaginate(art, items, { kind: kind }); } catch (e) { console.error('DeskMate: paging skipped', e); }
      art.append(nav);
      // When every sheet is visible the last one ends with its content, so the chat keeps no blank paper below it.
      var each = art.querySelectorAll(':scope>.sheet>.paper');
      if (each.length > 1 && open) each[each.length - 1].style.minHeight = '';
      // On wide screens reserve the tallest sheet so turning pages never moves the buttons or the chat below.
      tall = 0; art.querySelectorAll(':scope>.sheet').forEach(function (s) { tall = Math.max(tall, s.offsetHeight); });
      show();
      if (art.classList.contains('dm-paged') && !dmPhone()) art.style.minHeight = (tall + nav.offsetHeight) + 'px';
    }
    nav.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-all')) { open = !open; lay(); }
      else { cur += +b.dataset.go; show(); }
      // The buttons are below the paper, so reading goes on from the top of the sheet.
      dmReveal(art.querySelectorAll(':scope>.sheet')[cur]);
    };
    swipeSheets(art, function (step) {
      if (cur + step < 0 || cur + step >= art.querySelectorAll(':scope>.sheet').length) return false;
      cur += step; show(); return true;
    });
    lay();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lay);
    if (art.closest('.hand')) hand(art, lay);
    if (window.ResizeObserver) new ResizeObserver(function () {
      if (art.clientWidth !== width) { clearTimeout(timer); timer = setTimeout(lay, 100); }
    }).observe(art);
  }
  function run() {
    if (!document.getElementById('dm-css')) {
      var st = document.createElement('style'); st.id = 'dm-css'; st.textContent = CSS; document.head.appendChild(st);
      document.body.insertAdjacentHTML('beforeend', '<svg aria-hidden="true" style="position:absolute;width:0;height:0"><defs><filter id="dmPaperInk" x="-10%" y="-20%" width="120%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".045 .08" numOctaves="2" seed="17" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="dmPairRule" filterUnits="userSpaceOnUse" x="-8" y="-8" width="105%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".037 .049" numOctaves="2" seed="9" result="paper"/><feDisplacementMap in="SourceGraphic" in2="paper" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>');
    }
    var srcs = document.querySelectorAll('pre.dm-src,xmp.dm,script[type="text/x-deskmate"]');
    for (var k = 0; k < srcs.length; k++) {
      var el = srcs[k], kind = el.getAttribute('data-kind') || 'memo';
      if (el.dataset.done || !['memo','notes','report'].includes(el.dataset.kind) ||
          (el.hasAttribute('data-v') && el.dataset.v !== '1')) continue;
      var div = document.createElement('div');
      try {
        var theme = themes.includes(el.dataset.theme) ? el.dataset.theme : kind === 'report' ? 'corporate' : 'paper';
        var content = render(el.textContent.replace(/^\n/, ''), kind);
        div.dataset.kind = kind;
        div.className = 'dm memo';
        if (kind !== 'memo') {
          div.dataset.theme = theme;
          div.className = 'dm document ' + (themes.indexOf(theme) >= 3 ? 'plain' : 'hand');
          div.dataset.branding = el.dataset.branding || (kind === 'report' ? 'minimal' : 'full');
          content = '<div class="dm-skin theme-' + theme + (themes.indexOf(theme) >= 3 ? ' plain' : ' hand') + '" data-branding="' + esc(div.dataset.branding) + '"><article><div class="sheet"><div class="paper"><header><b>DeskMate</b><span>' +
            kind.toUpperCase() + '　/　1</span></header>' + content + '</div></div></article></div>';
        }
        div.innerHTML = content;
        if (kind === 'memo' || div.classList.contains('hand')) spaceHandwriting(div.querySelector('.paper') || div);
        el.after(div);
        if (kind !== 'memo') layoutSheets(div.querySelector('article'), kind);
        else fitMemo(div);
        if (el.tagName === 'SCRIPT') el.dataset.done = 1;
        else el.remove();
      } catch (err) {
        div.remove();
        console.error('DeskMate: original text retained', err);
      }
    }
  }
  window.DeskMate = { version: '0.4.0-rc.48', render: render, run: run };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
