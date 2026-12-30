const image = new Image();

image.onload = () => {

  const size = Math.floor(
    Math.min(image.naturalWidth, image.naturalHeight) * 0.24
  );

  const sourceX =
    (image.naturalWidth - size) / 2;

  const sourceY =
    (image.naturalHeight - size) / 2;

  // Extract clean centre paper texture

  const tile = document.createElement("canvas");

  tile.width = 180;
  tile.height = 180;

  const tileCtx = tile.getContext("2d");

  tileCtx.drawImage(
    image,
    sourceX,
    sourceY,
    size,
    size,
    0,
    0,
    180,
    180
  );

  // Calculate actual background colour

  const pixels = tileCtx.getImageData(
    0, 0, 180, 180
  ).data;

  let r = 0;
  let g = 0;
  let b = 0;

  const count = pixels.length / 4;

  for (let i = 0; i < pixels.length; i += 4) {

    r += pixels[i];
    g += pixels[i + 1];
    b += pixels[i + 2];

  }

  const paperColor =
    `rgb(${Math.round(r / count)},
         ${Math.round(g / count)},
         ${Math.round(b / count)})`;

  // Create a seamless mirrored texture

  const canvas = document.createElement("canvas");

  canvas.width = 360;
  canvas.height = 360;

  const ctx = canvas.getContext("2d");

  for (let row = 0; row < 2; row++) {

    for (let col = 0; col < 2; col++) {

      ctx.save();

      ctx.translate(
        col * 180 + (col ? 180 : 0),
        row * 180 + (row ? 180 : 0)
      );

      ctx.scale(
        col ? -1 : 1,
        row ? -1 : 1
      );

      ctx.drawImage(tile, 0, 0);

      ctx.restore();

    }
  }

  document.documentElement.style.setProperty(
    "--wedding-paper",
    paperColor
  );

  document.documentElement.style.setProperty(
    "--paper-texture",
    `url("${canvas.toDataURL("image/png")}")`
  );

};

image.src = "/family-bg.png";