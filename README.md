# felt-cat

**Pick your cat's coat and eyes, and it turns up in needle felt on a shelf in your browser.**

[**Make your cat**](https://nishida-s-08.github.io/felt-cat/)

![Eight felt cats, among them a grey tabby, a black and white tuxedo cat with a red collar, a calico, a Siamese with long fur and a blue-grey cat with folded ears](media/cats.jpg)

Eight patterns, eight coat colours, five kinds of eyes, short or long fur, ears up or folded, and a collar if yours would put up with one. The cat looks around, blinks and moves its tail, like a puppet in a stop-motion film.

- **Save picture** gives a square PNG, 1600 pixels wide, good as a profile picture.
- Choose the crossed-out wall and the picture comes without a background, down to the loose hairs. Handy for slides, stickers and blog posts.
- **Save film** gives an 8 second loop as mp4, or webm where the browser has no mp4.
- **Send link** opens the same cat for somebody else. The choices and the name are in the part of the address after `#`, which browsers do not send to the server.

There is no account, and your pictures and choices are never uploaded. You may use the pictures and films for anything, also commercially.

**Just need a picture?** [50 cats with transparent backgrounds](https://nishida-s-08.github.io/felt-cat/pictures/), free for anything.

## How it is made

No model files and no images of fur. The cat is a list of eggs and sticks in [`src/cat.js`](src/cat.js), and the wool is grown on it in the page. The wool and the stop motion come from [needle-felt](https://github.com/nishida-s-08/needle-felt), a skill that lets coding agents make scenes like this one, and the soft light from [long-exposure](https://github.com/nishida-s-08/long-exposure).

A new pattern is a few lines: a `patch` is an egg of another colour, and the fur takes that colour where the egg touches it. If your cat cannot be made with what is there, open an issue and describe it.

```sh
npm install
node build.mjs          # writes site/
```

[日本語の説明](README.ja.md) · MIT licence

The hosted page counts visits with [GoatCounter](https://www.goatcounter.com/): page path, title, referring site and screen width, without cookies. Copies you host yourself are not counted.
