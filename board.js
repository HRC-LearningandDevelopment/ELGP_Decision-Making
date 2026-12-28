/* Live whiteboard for narrated clips. A marker writes and draws in time with the voice.
   Handwriting: EMS Tech single-line font by Sheldon B. Michaels, SVG conversion by Windell H. Oskay, SIL Open Font License (scripts.sil.org/OFL).
   Each storyboard step is [start second, end second, what to draw]. Seconds match the clip's MP3, so re-time the steps if the audio changes. */
(() => {
if (customElements.get('hand-board')) return;
const GLYPHS = {" ":[378,""],"!":[88,"M 122 684 L 118 202 M 137 25 L 115 9"],"\"":[224,"M 142 772 L 139 589 L 148 561 M 243 772 L 239 583 L 246 564"],"#":[677,"M 249 605 L 258 104 M 447 630 L 472 110 M 91 444 L 375 472 L 665 485 M 123 246 L 400 284 L 665 309"],"$":[586,"M 561 592 L 356 583 L 246 558 L 151 510 L 110 460 L 107 413 L 135 365 L 205 346 L 384 346 L 510 359 L 583 340 L 598 299 L 583 252 L 504 205 L 419 161 L 296 139 L 154 132 M 318 816 L 387 -54"],"%":[639,"M 224 621 L 158 605 L 142 545 L 148 510 L 176 488 L 249 491 L 306 523 L 312 583 L 284 608 L 224 621 M 595 671 L 230 16 M 523 151 L 501 88 L 523 38 L 570 35 L 617 41 L 674 85 L 674 135 L 652 161 L 598 167 L 523 151"],"&":[728,"M 750 309 L 690 233 L 605 164 L 488 88 L 375 32 L 271 3 L 186 6 L 142 28 L 145 91 L 170 145 L 334 362 L 400 482 L 416 548 L 425 617 L 410 665 L 381 687 L 337 680 L 280 649 L 239 598 L 220 554 L 217 466 L 233 397 L 277 331 L 315 284 L 391 214 L 498 123 L 602 66 L 662 41 L 687 41"],"'":[142,"M 148 611 L 107 479"],"(":[299,"M 299 813 L 230 734 L 173 624 L 135 517 L 113 400 L 104 299 L 123 192 L 161 66 L 217 -35"],")":[353,"M 113 788 L 208 709 L 268 611 L 321 485 L 343 381 L 346 287 L 331 195 L 293 113 L 265 60 L 195 -19"],"*":[536,"M 324 419 L 410 668 L 372 428 L 573 488 L 365 397 L 416 154 L 315 359 L 176 167 L 290 406 L 135 529 L 324 444"],"+":[551,"M 306 479 L 318 306 L 337 126 L 346 54 M 101 255 L 192 274 L 302 293 L 422 309 L 558 312"],",":[167,"M 158 50 L 113 -50 L 85 -88"],"-":[318,"M 110 233 L 227 252 L 309 261"],".":[110,"M 98 9 L 113 13"],"/":[488,"M 532 674 L 410 482 L 334 353 L 271 261 L 195 145 L 104 6"],"0":[646,"M 400 668 L 466 662 L 548 627 L 611 551 L 643 466 L 658 369 L 643 246 L 598 148 L 517 60 L 428 19 L 293 9 L 180 41 L 120 104 L 94 183 L 110 324 L 148 450 L 214 567 L 271 627 L 337 665 L 400 668"],"1":[239,"M 173 671 L 154 16"],"2":[551,"M 117 558 L 186 617 L 258 658 L 346 680 L 397 680 L 447 646 L 466 595 L 457 523 L 432 450 L 375 340 L 299 217 L 208 107 L 129 19 L 230 19 L 356 32 L 463 54 L 561 79"],"3":[523,"M 101 608 L 139 614 L 268 658 L 362 674 L 441 677 L 488 668 L 513 633 L 510 580 L 479 529 L 391 454 L 280 378 L 186 328 L 309 378 L 416 394 L 485 369 L 513 328 L 510 265 L 457 183 L 372 104 L 284 47 L 176 9 L 139 3"],"4":[517,"M 432 0 L 428 532 L 419 639 L 394 674 L 324 621 L 164 416 L 101 328 L 406 340 L 539 362"],"5":[548,"M 580 668 L 447 627 L 318 592 L 230 583 L 126 573 L 132 677 L 110 331 L 180 337 L 299 359 L 413 362 L 495 353 L 554 293 L 564 217 L 545 151 L 469 91 L 372 47 L 261 22 L 113 9 L 113 38"],"6":[671,"M 438 668 L 356 643 L 280 586 L 211 504 L 161 432 L 126 334 L 123 233 L 139 161 L 195 82 L 277 28 L 337 9 L 406 6 L 498 16 L 595 66 L 662 145 L 680 192 L 677 249 L 652 287 L 598 290 L 513 255 L 425 186 L 369 139 L 318 88 L 284 47"],"7":[567,"M 98 636 L 246 639 L 422 671 L 576 687 L 520 621 L 444 472 L 384 340 L 353 208 L 337 132 L 331 47"],"8":[658,"M 397 668 L 293 621 L 233 561 L 211 488 L 224 432 L 268 394 L 328 378 L 419 406 L 476 422 L 564 432 L 649 397 L 706 315 L 699 224 L 633 123 L 545 54 L 444 16 L 321 9 L 227 28 L 151 101 L 139 173 L 164 239 L 217 306 L 284 362 L 324 381 L 532 432 L 611 485 L 665 529 L 671 586 L 646 633 L 608 658 L 510 680 L 397 668"],"9":[532,"M 576 454 L 454 422 L 353 406 L 249 400 L 167 416 L 120 447 L 117 498 L 145 558 L 239 630 L 340 662 L 435 671 L 495 643 L 542 595 L 573 523 L 570 400 L 545 302 L 504 205 L 444 107 L 375 47 L 318 19"],":":[161,"M 120 343 L 142 340 M 164 117 L 183 117"],";":[91,"M 94 331 L 110 331 M 117 60 L 91 -57 L 72 -110 L 50 -151"],"<":[504,"M 463 441 L 265 284 L 195 224 L 268 167 L 391 117 L 438 98 L 476 79"],"=":[498,"M 132 299 L 438 337 M 139 158 L 334 186 L 460 208"],">":[498,"M 158 419 L 268 378 L 346 343 L 460 306 L 410 258 L 331 198 L 268 151 L 176 82"],"?":[517,"M 94 646 L 195 668 L 306 680 L 384 680 L 466 655 L 520 621 L 536 576 L 529 526 L 485 482 L 428 438 L 321 365 L 214 315 L 236 290 L 299 277 L 353 277 M 321 19 L 346 19"],"@":[1137,"M 718 472 L 639 485 L 513 447 L 457 391 L 441 346 L 447 296 L 491 271 L 567 293 L 646 346 L 690 387 L 718 435 L 756 378 L 810 346 L 879 356 L 936 387 L 951 425 L 945 501 L 901 580 L 838 630 L 706 680 L 551 684 L 419 646 L 321 589 L 249 523 L 189 432 L 142 337 L 126 224 L 167 117 L 265 47 L 387 13 L 513 -3 L 662 9 L 825 38 L 958 79 L 1062 135 L 1137 205"],"A":[674,"M 107 3 L 227 318 L 302 526 L 356 671 L 372 668 L 432 570 L 520 391 L 583 233 L 639 94 L 687 9 M 195 243 L 312 268 L 447 309 L 561 331 L 668 356"],"B":[756,"M 135 655 L 139 369 L 151 192 L 173 6 L 334 19 L 504 57 L 639 110 L 734 170 L 750 230 L 728 293 L 639 343 L 545 356 L 438 369 L 315 359 L 180 346 L 372 397 L 495 450 L 580 501 L 608 551 L 602 605 L 570 630 L 491 665 L 378 684 L 265 687 L 94 677"],"C":[747,"M 580 646 L 542 680 L 447 693 L 328 655 L 220 580 L 154 485 L 120 403 L 104 312 L 101 217 L 151 129 L 214 63 L 290 28 L 391 16 L 513 35 L 611 85 L 696 151 L 756 202"],"D":[684,"M 123 674 L 126 0 L 217 13 L 328 47 L 444 107 L 539 173 L 614 249 L 674 337 L 693 410 L 684 491 L 617 570 L 507 630 L 400 658 L 290 665 L 208 655 L 126 636"],"E":[621,"M 539 668 L 129 655 L 126 309 L 548 356 L 129 309 L 142 22 L 627 54"],"F":[734,"M 759 662 L 542 649 L 394 624 L 258 611 L 154 589 L 135 680 L 167 529 L 195 372 L 195 284 L 132 255 L 252 302 L 482 340 L 693 375 L 249 302 L 195 277 L 192 9"],"G":[747,"M 548 680 L 457 671 L 359 624 L 287 561 L 230 501 L 170 394 L 129 280 L 123 176 L 142 101 L 189 47 L 280 9 L 375 25 L 488 79 L 561 132 L 617 186 L 630 211 L 636 403 L 331 350 L 743 419 L 639 400 L 639 -44"],"H":[602,"M 154 677 L 142 343 L 142 189 L 164 0 L 145 328 L 91 309 L 220 334 L 365 350 L 548 359 L 548 674 L 545 280 L 558 129 L 573 50 L 592 13"],"I":[107,"M 129 671 L 126 410 L 123 277 L 126 164 L 126 22"],"J":[548,"M 532 671 L 539 309 L 532 173 L 510 88 L 479 44 L 416 19 L 340 22 L 268 35 L 183 63 L 126 107 L 88 145 L 82 173"],"K":[605,"M 142 655 L 126 422 L 123 268 L 123 9 M 595 665 L 428 536 L 315 450 L 198 387 L 145 346 L 126 265 L 239 220 L 387 154 L 498 101 L 586 44 L 627 19"],"L":[617,"M 148 671 L 148 665 L 151 391 L 151 227 L 142 85 L 139 28 L 340 28 L 627 22"],"M":[841,"M 113 28 L 145 346 L 170 573 L 192 662 L 211 668 L 255 636 L 331 482 L 410 331 L 479 189 L 523 252 L 639 469 L 743 671 L 765 655 L 788 564 L 810 410 L 835 246 L 860 13"],"N":[655,"M 120 28 L 129 243 L 132 428 L 132 627 L 148 658 L 255 542 L 381 378 L 545 167 L 633 47 L 636 164 L 636 391 L 633 677"],"O":[693,"M 403 677 L 321 662 L 233 605 L 164 520 L 110 410 L 104 280 L 148 145 L 217 79 L 293 38 L 400 28 L 532 41 L 639 113 L 706 230 L 709 350 L 693 466 L 630 564 L 592 617 L 532 652 L 460 677 L 403 677"],"P":[677,"M 145 28 L 145 205 L 154 450 L 161 551 L 189 621 L 277 665 L 413 687 L 548 684 L 665 639 L 699 602 L 696 526 L 655 463 L 564 406 L 450 372 L 343 356 L 151 350"],"Q":[762,"M 633 107 L 677 158 L 712 265 L 724 403 L 702 523 L 627 611 L 510 668 L 403 665 L 306 624 L 239 558 L 173 463 L 139 353 L 113 246 L 145 117 L 217 50 L 302 6 L 403 -9 L 488 3 L 561 32 L 643 98 L 747 32 L 586 142 L 441 274 L 422 277"],"R":[693,"M 123 665 L 132 353 L 139 22 L 148 422 L 129 605 L 230 665 L 350 684 L 447 671 L 523 668 L 580 655 L 614 621 L 624 580 L 573 539 L 482 504 L 397 466 L 302 435 L 145 387 L 139 362 L 255 299 L 346 236 L 485 154 L 699 13 L 721 9"],"S":[674,"M 630 665 L 501 643 L 369 608 L 249 573 L 198 532 L 173 501 L 164 472 L 189 428 L 321 384 L 444 340 L 570 290 L 639 252 L 680 217 L 677 183 L 624 120 L 501 57 L 356 9 L 249 3 L 173 13 L 129 35 L 113 66"],"T":[652,"M 76 671 L 268 662 L 438 652 L 605 652 L 684 671 M 331 652 L 309 337 L 299 170 L 299 28"],"U":[580,"M 148 655 L 110 441 L 91 277 L 91 173 L 129 85 L 176 32 L 290 22 L 400 72 L 488 154 L 542 306 L 567 438 L 561 662 L 561 25"],"V":[633,"M 85 662 L 365 44 L 403 38 L 526 350 L 668 671"],"W":[1017,"M 110 671 L 372 32 L 450 211 L 598 551 L 639 510 L 709 400 L 819 176 L 895 35 L 945 176 L 989 369 L 1040 662"],"X":[639,"M 104 668 L 284 422 L 510 186 L 665 44 M 649 684 L 419 391 L 261 202 L 132 35 L 123 32"],"Y":[536,"M 110 671 L 180 608 L 274 501 L 416 346 L 536 671 L 567 699 L 539 671 L 403 299 L 315 19"],"Z":[658,"M 123 668 L 684 671 L 602 545 L 384 284 L 192 57 L 173 35 L 274 9 L 384 6 L 709 25"],"[":[450,"M 375 847 L 123 788 L 139 328 L 170 -63 L 438 -22"],"\\":[517,"M 85 589 L 277 315 L 416 132 L 523 13"],"]":[576,"M 101 765 L 249 794 L 422 816 L 479 822 L 488 510 L 498 296 L 507 57 L 513 -50 L 416 -72 L 299 -85 L 205 -91"],"^":[293,"M 104 340 L 129 391 L 217 454 L 274 419 L 340 346"],"_":[740,"M 142 3 L 306 32 L 479 44 L 731 66"],"`":[142,"M 104 605 L 170 551"],"a":[532,"M 536 277 L 479 151 L 387 66 L 321 28 L 258 6 L 170 16 L 123 47 L 110 145 L 158 243 L 220 337 L 321 406 L 397 441 L 454 441 L 523 428 L 536 381 L 548 3"],"b":[589,"M 145 671 L 151 41 L 198 22 L 280 38 L 403 88 L 554 208 L 614 312 L 636 394 L 617 438 L 570 457 L 460 447 L 362 381 L 255 306 L 158 167"],"c":[602,"M 536 416 L 504 444 L 410 454 L 309 416 L 224 353 L 132 233 L 104 107 L 164 35 L 287 -3 L 419 3 L 513 25 L 614 79"],"d":[558,"M 554 652 L 539 387 L 532 217 L 539 79 L 542 19 L 536 183 L 444 85 L 296 19 L 192 13 L 120 54 L 98 161 L 151 265 L 280 353 L 397 372 L 485 359 L 542 299"],"e":[532,"M 139 296 L 265 299 L 410 302 L 504 318 L 520 353 L 507 387 L 425 460 L 321 460 L 227 425 L 161 365 L 113 243 L 98 170 L 94 120 L 148 50 L 236 6 L 337 13 L 444 38 L 520 76 L 548 110"],"f":[602,"M 611 542 L 523 636 L 419 684 L 350 690 L 268 636 L 230 551 L 230 460 L 246 375 L 280 183 L 293 25 L 268 255 L 82 227 L 435 274 L 598 296"],"g":[551,"M 554 261 L 488 148 L 369 54 L 239 6 L 148 6 L 120 54 L 158 173 L 252 315 L 359 403 L 428 438 L 498 428 L 554 384 L 570 -63 L 558 -214 L 523 -309 L 479 -372 L 438 -406 L 384 -416 L 343 -419 L 230 -416"],"h":[517,"M 139 668 L 129 356 L 139 6 L 164 271 L 243 372 L 334 428 L 416 425 L 472 378 L 529 271 L 539 167 L 542 28"],"i":[252,"M 180 636 L 198 636 M 205 447 L 214 44 L 233 25"],"j":[167,"M 72 633 L 88 655 M 94 491 L 94 312 L 107 104 L 117 -195 L 107 -312 L 76 -359 L 38 -372 L 9 -372 L -72 -353 L -123 -312"],"k":[501,"M 91 674 L 110 293 L 110 13 L 117 246 L 205 321 L 432 472 L 126 258 L 246 170 L 517 22"],"l":[202,"M 167 690 L 176 249 L 183 41"],"m":[847,"M 123 463 L 129 3 L 167 318 L 230 413 L 340 460 L 406 463 L 450 435 L 485 350 L 472 3 L 507 324 L 583 410 L 690 460 L 781 460 L 838 435 L 850 356 L 854 208 L 860 13"],"n":[485,"M 91 450 L 94 19 L 91 324 L 208 400 L 321 454 L 394 460 L 447 454 L 482 416 L 507 306 L 504 9"],"o":[554,"M 346 469 L 220 413 L 154 318 L 110 224 L 132 98 L 173 28 L 306 6 L 416 35 L 529 107 L 592 224 L 570 369 L 520 425 L 463 460 L 346 469"],"p":[517,"M 107 441 L 113 -378 L 110 378 L 224 441 L 353 469 L 498 447 L 545 378 L 536 271 L 491 198 L 400 120 L 306 72 L 117 25"],"q":[517,"M 526 406 L 498 454 L 428 463 L 302 413 L 211 328 L 148 227 L 117 135 L 126 50 L 208 3 L 299 9 L 406 57 L 463 113 L 501 180 L 529 353 L 545 -406"],"r":[523,"M 129 469 L 117 16 L 148 271 L 224 369 L 321 425 L 400 457 L 435 460 L 539 450 L 551 441"],"s":[466,"M 501 428 L 469 460 L 375 460 L 268 438 L 170 387 L 129 321 L 129 249 L 170 217 L 261 217 L 359 236 L 422 233 L 472 214 L 504 186 L 495 139 L 397 63 L 271 28 L 198 0 L 167 3"],"t":[419,"M 277 671 L 293 6 L 284 378 L 91 378 L 450 381"],"u":[501,"M 135 460 L 110 315 L 101 148 L 139 50 L 217 9 L 350 19 L 425 66 L 466 85 L 507 142 L 536 202 L 513 472 L 545 13"],"v":[539,"M 123 466 L 337 57 L 362 16 L 425 167 L 561 450"],"w":[775,"M 110 460 L 180 236 L 249 98 L 296 25 L 315 38 L 403 312 L 419 372 L 460 343 L 621 47 L 662 22 L 806 457"],"x":[485,"M 104 447 L 321 214 L 523 13 L 315 214 L 485 447 L 321 211 L 195 69 L 126 3"],"y":[589,"M 113 425 L 438 -38 L 617 435 L 290 -425"],"z":[504,"M 120 454 L 132 454 L 520 450 L 539 435 L 438 321 L 255 158 L 145 50 L 135 19 L 239 19 L 532 19 L 558 9"],"{":[350,"M 419 822 L 369 819 L 312 788 L 280 731 L 271 655 L 277 526 L 271 507 L 189 438 L 161 403 L 158 362 L 176 318 L 255 258 L 299 220 L 302 94 L 321 -13 L 365 -69 L 416 -98 L 463 -104"],"|":[139,"M 139 715 L 148 -38"],"}":[413,"M 154 822 L 233 803 L 284 753 L 299 621 L 287 498 L 369 447 L 425 400 L 438 356 L 406 331 L 284 236 L 287 139 L 277 25 L 239 -41 L 192 -76 L 110 -101"],"~":[450,"M 110 284 L 148 343 L 192 375 L 227 375 L 280 337 L 346 284 L 397 293 L 438 309 L 491 387"]};
const INK = '#17294A', BLUE = '#0284B0', TEAL = '#0E9C92', PURPLE = '#6A58DC', AMBER = '#C97A00', PINK = '#D93A62', GREEN = '#169A5F';

// ---- drawing helpers: every helper returns a list of pen strokes ----
let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - .5; };
const text = (s, x, y, size, o = {}) => { const k = size / 1000, w = [...s].reduce((a, c) => a + (GLYPHS[c] || GLYPHS[' '])[0] * k, 0); let cx = o.mid ? x - w / 2 : x; const out = [];
  for (const c of s) { const [adv, d] = GLYPHS[c] || GLYPHS[' '];
    for (const sub of d.split(/(?=M)/)) { if (!sub.trim()) continue; let i = 0; const X = cx;
      out.push(sub.replace(/-?\d+(\.\d+)?/g, n => (i++ % 2 ? y - n * k : X + n * k).toFixed(1))); }
    cx += adv * k; }
  return out; };
const line = (x1, y1, x2, y2, wob = 7) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, a = rnd() * wob, b = rnd() * wob;
  return [`M${x1} ${y1}C${(x1 + dx * .33 + nx * a).toFixed(1)} ${(y1 + dy * .33 + ny * a).toFixed(1)} ${(x1 + dx * .66 + nx * b).toFixed(1)} ${(y1 + dy * .66 + ny * b).toFixed(1)} ${x2} ${y2}`]; };
const tip = (x, y, ang, s = 30) => { const p = q => `${(x - s * Math.cos(ang + q)).toFixed(1)} ${(y - s * Math.sin(ang + q)).toFixed(1)}`; return [`M${p(.5)}L${x} ${y}L${p(-.5)}`]; };
const arrow = (x1, y1, x2, y2, bend = 0, s) => { const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend; return [`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`, ...tip(x2, y2, Math.atan2(y2 - my, x2 - mx), s)]; };
const loop = (cx, cy, rx, ry) => { const p = []; for (let i = 0; i <= 26; i++) { const a = -2.2 + i / 26 * 6.75, g = 1 + i / 26 * .05; p.push(`${(cx + Math.cos(a) * rx * g).toFixed(1)} ${(cy + Math.sin(a) * ry * g).toFixed(1)}`); } return ['M' + p.join('L')]; };
const box = (x, y, w, h) => [`M${x + 6} ${y - 2}L${x + w} ${y + 4}L${x + w - 5} ${y + h}L${x} ${y + h - 5}L${x + 3} ${y - 8}`];
const star = (cx, cy, r) => { const p = []; for (let i = 0; i <= 5; i++) { const a = -Math.PI / 2 + i * Math.PI * .8; p.push(`${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`); } return ['M' + p.join('L')]; };
const dot = (cx, cy, r = 9) => [`M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}`];

// ---- storyboards ----
const bones = [[230, 'People', BLUE], [600, 'Process', TEAL], [970, 'Systems', PURPLE], [230, 'Payer', AMBER], [600, 'Client', PINK], [970, 'Data', GREEN]];
const SPINE = 425, UP = 185, LOW = 668, SLANT = 170;
const bone = i => { const x = bones[i][0], up = i < 3; return line(x, up ? UP : LOW, x + SLANT, SPINE); };
const name = i => text(bones[i][1], bones[i][0], i < 3 ? 158 : 738, 80, { mid: true });
const twigs = i => { const x = bones[i][0], up = i < 3, y0 = up ? UP : LOW; return [.36, .66].flatMap(f => { const px = x + SLANT * f, py = y0 + (SPINE - y0) * f; return line(px + 4, py, px + 88, py, 5); }); };
const T = [25.62, 26.45, 27.35, 28.3, 29.15, 30.05];
const BOARDS = {
  'av-dm-fish': {
    title: 'See Every Possible Cause',
    alt: 'Whiteboard animation. A marker draws the 5 Whys as one path, then a fishbone: the problem in the head, and six bones labelled People, Process, Systems, Payer, Client and Data. It ends with three steps: vote, check with data, fix.',
    scenes: [
      { erase: [8.98, 9.62], steps: [
        [.2, 1.05, text('5 Whys', 150, 170, 130), BLUE, 9],
        [1.45, 2.25, text('one path', 165, 270, 84)],
        [2.35, 2.62, arrow(300, 310, 300, 405)], [2.62, 2.95, text('why?', 225, 480, 84), BLUE],
        [2.98, 3.2, arrow(300, 510, 300, 605)], [3.2, 3.5, text('why?', 225, 680, 84), BLUE],
        [3.52, 3.95, arrow(300, 710, 300, 820)],
        [4.25, 4.95, box(1130, 330, 340, 150), PINK, 8], [4.35 + .62, 5.35, text('Problem', 1300, 428, 70, { mid: true }), PINK],
        [5.4, 5.62, arrow(870, 215, 1110, 335)], [5.62, 5.84, arrow(820, 405, 1105, 405)], [5.84, 6.06, arrow(870, 630, 1110, 480)],
        [6.08, 6.75, text('more than one cause?', 815, 745, 66), AMBER],
        [7.45, 8.45, text('Fishbone!', 830, 122, 112), TEAL, 9], [8.5, 8.8, line(835, 152, 1290, 146, 18), TEAL, 8]
      ] },
      { erase: [16.55, 17.2], steps: [
        [10.1, 11.55, text('Kaoru Ishikawa', 130, 210, 140), BLUE, 9], [11.6, 11.9, line(135, 250, 1010, 243, 22), BLUE, 7],
        [11.95, 13.3, text('Japanese quality expert', 140, 355, 88)],
        [13.6, 14.1, arrow(300, 410, 440, 545, .25)],
        [14.65, 15.95, text('Ishikawa diagram', 480, 600, 116), PURPLE, 9],
        [15.98, 16.12, text('=', 480, 750, 100)], [16.12, 16.5, text('fishbone', 570, 750, 100), TEAL]
      ] },
      { steps: [
        [17.3, 18.1, box(1235, 335, 325, 180), PINK, 9], [18.2, 18.85, text('Problem', 1397, 448, 74, { mid: true }), PINK, 8],
        [18.88, 19.25, [...line(60, SPINE, 1215, SPINE, 14), ...tip(1222, SPINE, 0, 36)], INK, 10],
        ...[0, 1, 2, 3, 4, 5].map(i => [19.3 + i * .2, 19.3 + i * .2 + .18, bone(i), INK, 8]),
        [20.75, 21.75, text('causes hide', 1220, 640, 60), AMBER], [21.78, 22.1, text('here', 1310, 705, 60), AMBER], [22.12, 22.4, arrow(1205, 612, 1085, 548, .2), AMBER],
        [23.35, 24.7, text('6 categories', 1195, 95, 62)], [24.75, 25.1, line(1200, 122, 1545, 116, 14)],
        ...T.map((t, i) => [t, t + (i === 5 ? .7 : .74), name(i), bones[i][2], 8]),
        [31.55, 32.35, loop(238, 132, 160, 70), PINK, 7], [33.35, 34.3, text('mistakes?', 28, 320, 54), PINK],
        [36.95, 37.7, loop(608, 132, 174, 70), TEAL, 7], [37.95, 38.75, loop(980, 132, 178, 70), PURPLE, 7],
        ...[0, 1, 2, 5, 4, 3].map((i, n) => [39.35 + n * .3, 39.35 + n * .3 + .27, twigs(i), bones[i][2], 7]),
        [43.35, 43.95, [...line(24, 324, 268, 288, 10), ...line(30, 282, 262, 332, 10)], INK, 8],
        [46.6, 47.1, text('Vote', 130, 866, 86), PURPLE, 9], [47.15, 47.35, dot(1115, 250), PURPLE, 14], [47.35, 47.55, dot(1160, 250), PURPLE, 14], [47.55, 47.75, dot(1205, 250), PURPLE, 14],
        [47.8, 48.1, arrow(345, 840, 480, 840)], [48.3, 49.15, text('Check with data', 520, 866, 86), BLUE, 9],
        [49.2, 49.5, arrow(1235, 840, 1365, 840)], [49.75, 50.2, text('Fix', 1420, 866, 86), GREEN, 9], [50.25, 50.6, loop(1474, 836, 98, 48), GREEN, 7]
      ] }
    ]
  }
};

const NS = 'http://www.w3.org/2000/svg', el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
const ease = x => x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;
let uid = 0;

class HandBoard extends HTMLElement {
  connectedCallback() {
    if (this.svg) { this.run(); return; }
    const B = BOARDS[this.getAttribute('clip')]; if (!B) return;
    this.B = B; this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches; const id = 'hb' + (++uid);
    this.style.cssText = 'display:block;width:100%';
    const s = this.svg = el('svg', { viewBox: '0 0 1600 900', role: 'img', 'aria-label': B.alt, style: 'display:block;width:100%;height:auto' }); this.appendChild(s);
    const defs = el('defs', {}, s), gr = el('linearGradient', { id: id + 'g', x1: 0, y1: 0, x2: 1, y2: 1 }, defs);
    el('stop', { offset: 0, 'stop-color': '#FFFFFF' }, gr); el('stop', { offset: .55, 'stop-color': '#F7FAFB' }, gr); el('stop', { offset: 1, 'stop-color': '#EAF1F4' }, gr);
    el('rect', { x: 0, y: 0, width: 1600, height: 900, fill: `url(#${id}g)` }, s);
    this.idle = el('g', {}, s); text(B.title, 800, 455, 112, { mid: true }).forEach(d => el('path', { d, fill: 'none', stroke: BLUE, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, this.idle));
    line(330, 505, 1270, 496, 24).forEach(d => el('path', { d, fill: 'none', stroke: TEAL, 'stroke-width': 8, 'stroke-linecap': 'round' }, this.idle));
    this.strokes = []; this.wipes = [];
    B.scenes.forEach((sc, n) => {
      const g = el('g', {}, s);
      if (sc.erase) { const m = el('mask', { id: id + 'm' + n, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1600, height: 900 }, defs); el('rect', { width: 1600, height: 900, fill: '#fff' }, m);
        const p = el('path', { d: 'M-80 110L1680 200L-80 400L1680 520L-80 700L1680 830', fill: 'none', stroke: '#000', 'stroke-width': 270, 'stroke-linejoin': 'round' }, m), L = p.getTotalLength();
        p.style.strokeDasharray = L + ' ' + L; p.style.strokeDashoffset = L; g.setAttribute('mask', `url(#${id}m${n})`); this.wipes.push({ g, p, L, a: sc.erase[0], b: sc.erase[1] }); }
      sc.steps.forEach(([a, b, ds, color = INK, w = 7]) => {
        const ps = ds.map(d => { const p = el('path', { d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return { p, L: Math.max(p.getTotalLength(), .1) }; });
        const hop = 26, tot = ps.reduce((q, x) => q + x.L + hop, -hop); let acc = 0;
        ps.forEach(x => { const t0 = a + (b - a) * acc / tot, t1 = a + (b - a) * (acc + x.L) / tot; acc += x.L + hop;
          x.p.style.strokeDasharray = x.L + ' ' + (x.L + 40); x.p.style.strokeDashoffset = x.L; x.p.style.visibility = 'hidden'; this.strokes.push({ p: x.p, L: x.L, t0, t1, color, st: 0 }); });
      });
    });
    this.strokes.sort((x, y) => x.t0 - y.t0);
    this.strokes.forEach(k => { const a = k.p.getPointAtLength(0), b = k.p.getPointAtLength(k.L); k.a = [a.x, a.y]; k.b = [b.x, b.y]; });
    // felt eraser
    this.er = el('g', { visibility: 'hidden' }, s); el('rect', { x: -95, y: -62, width: 190, height: 124, rx: 16, fill: '#0B1E3A' }, this.er); el('rect', { x: -95, y: 30, width: 190, height: 40, rx: 10, fill: '#8A97A8' }, this.er); el('rect', { x: -70, y: -36, width: 140, height: 12, rx: 6, fill: '#2DD4C8' }, this.er);
    // marker, tip at 0,0
    this.pen = el('g', {}, s); const q = el('g', { transform: 'rotate(-38)' }, this.pen);
    el('ellipse', { cx: 24, cy: 175, rx: 20, ry: 132, fill: 'rgba(11,30,58,.07)', transform: 'rotate(-4)' }, q);
    this.nib = el('path', { d: 'M-5 2L5 2L10 34L-10 34Z' }, q); el('path', { d: 'M-10 34L10 34L21 74L-21 74Z', fill: '#DAE4EA' }, q);
    el('rect', { x: -23, y: 74, width: 46, height: 212, rx: 8, fill: '#FFFFFF', stroke: '#B9C7D2', 'stroke-width': 3 }, q); this.band = el('rect', { x: -23, y: 112, width: 46, height: 108 }, q);
    this.cap = el('rect', { x: -21, y: 286, width: 42, height: 26, rx: 8 }, q); el('rect', { x: -14, y: 82, width: 8, height: 196, rx: 4, fill: 'rgba(255,255,255,.55)' }, q);
    this.rest = [1440, 610]; this.run();
  }
  disconnectedCallback() { cancelAnimationFrame(this.raf); this.raf = 0; }
  run() { cancelAnimationFrame(this.raf); this.last = undefined; const f = () => { this.raf = requestAnimationFrame(f); const c = window.__avClock; this.show(c ? c(this.getAttribute('clip')) : null); }; f(); }
  tint(c) { if (this.ink === c) return; this.ink = c; [this.nib, this.band, this.cap].forEach(x => x.setAttribute('fill', c)); }
  show(t) {
    if (t === this.last) return; this.last = t;
    this.idle.style.display = t == null ? '' : 'none';
    const T = t == null ? -1 : t; let cur = null, prev = null, next = null;
    for (const k of this.strokes) {
      const st = T >= k.t1 ? 2 : T >= k.t0 ? 1 : 0;
      if (st === 1) cur = k; else if (st === 2) prev = k; else if (!next) next = k;
      if (st !== k.st || st === 1) { k.st = st; k.p.style.visibility = st ? 'visible' : 'hidden'; k.p.style.strokeDashoffset = st === 2 || (st && this.calm) ? 0 : k.L * (1 - (T - k.t0) / (k.t1 - k.t0)); }
    }
    let wiping = false;
    for (const w of this.wipes) { const x = Math.min(1, Math.max(0, (T - w.a) / (w.b - w.a))); w.g.style.display = x >= 1 ? 'none' : ''; w.p.style.strokeDashoffset = w.L * (1 - x);
      if (x > 0 && x < 1) { wiping = true; const p = w.p.getPointAtLength(w.L * x); this.er.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(-12)`); } }
    this.er.setAttribute('visibility', wiping && !this.calm ? 'visible' : 'hidden');
    let x, y;
    if (cur) { const p = cur.p.getPointAtLength(cur.L * (T - cur.t0) / (cur.t1 - cur.t0)); x = p.x; y = p.y; this.tint(cur.color); }
    else { // travel to the next stroke; wait beside the board when there's a long pause
      const A = prev ? prev.b : this.rest, tA = prev ? prev.t1 : 0, out = [1720, 760];
      if (T < 0) { [x, y] = this.rest; this.tint(BLUE); }
      else if (!next) { const f = ease(Math.min(1, Math.max(0, (T - tA) / .8))); x = A[0] + (out[0] - A[0]) * f; y = A[1] + (out[1] - A[1]) * f; if (prev) this.tint(prev.color); }
      else { const N = next.a, gap = next.t0 - tA;
        if (gap > 1.3) { const h = [Math.min(1500, A[0] + 130), Math.min(800, A[1] + 110)];
          if (T < next.t0 - .45) { const f = ease(Math.min(1, (T - tA) / .5)); x = A[0] + (h[0] - A[0]) * f; y = A[1] + (h[1] - A[1]) * f; }
          else { const f = ease((T - next.t0 + .45) / .45); x = h[0] + (N[0] - h[0]) * f; y = h[1] + (N[1] - h[1]) * f; } }
        else { const f = ease((T - tA) / (gap || 1)); x = A[0] + (N[0] - A[0]) * f; y = A[1] + (N[1] - A[1]) * f - Math.sin(Math.PI * f) * Math.min(24, gap * 60); }
        this.tint(T > next.t0 - .2 || !prev ? next.color : prev.color); }
    }
    this.pen.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    this.pen.setAttribute('visibility', wiping || this.calm ? 'hidden' : 'visible');
  }
}
customElements.define('hand-board', HandBoard);
window.HAND_BOARDS = Object.keys(BOARDS);
})();
