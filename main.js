console.log("JavaScript is working!");
const body = document.querySelector("body");

function parallax(event) {
  const xLocation = event.pageX;
  const yLocation = event.pageY;

  const xTotal = body.getBoundingClientRect().width;
  const yTotal = body.getBoundingClientRect().height;

  const xPercentage = (xLocation / xTotal) * 100;
  const yPercentage = (yLocation / yTotal) * 100;

  body.style.backgroundPosition = `${xPercentage}% ${yPercentage}%`;
}

const title = document.querySelector(".title");

function wobble(event) {
  // getting our values
  const xLocation = event.pageX;
  const yLocation = event.pageY;

  const titleWidth = title.getBoundingClientRect().width;
  const titleHeight = title.getBoundingClientRect().height;

  const titleX = title.getBoundingClientRect().x + titleWidth / 2;
  const titleY = title.getBoundingClientRect().y + titleHeight / 2;

  console.log("xLocation: ", xLocation);
  console.log("yLocation: ", yLocation);
  console.log("titleWidth: ", titleWidth);
  console.log("titleHeight: ", titleHeight);
  console.log("titleX: ", titleX);
  console.log("titleY: ", titleY);
  console.log("******");

  if (
    titleX - titleWidth / 2 <= xLocation <= titleX + titleWidth / 2 &&
    titleY - titleHeight / 2 <= yLocation <= titleY + titleHeight / 2
  ) {
    const xPercentage = (xLocation - titleX) / titleWidth;
    const yPercentage = (yLocation - titleY) / titleHeight;

    const maxDistanceX = 20;
    const maxDistanceY = (maxDistanceX * titleHeight) / titleWidth;

    const xOffset = xLocation - titleX;
    const yOffset = -1 * (yLocation - titleY);

    const rotationRad = Math.atan(yOffset / xOffset);
    let rotationDeg = (rotationRad * 180) / Math.PI;

    rotationDeg =
      (rotationDeg * Math.sqrt(xOffset * xOffset + yOffset * yOffset)) /
      Math.sqrt(
        (titleWidth / 2) * (titleWidth / 2) +
          (titleHeight / 2) * (titleHeight / 2)
      );

    const percentageOffset = Math.abs(xOffset / (titleWidth / 2));
    rotationDeg = (rotationDeg * percentageOffset) / 2;

    title.style.transform = `
    translate(${xPercentage * maxDistanceX}px, ${yPercentage * maxDistanceY}px)
    rotate(${-rotationDeg}deg)
    `;
  } else {
    return;
  }
}

function unwobble() {
  title.style.transform = "none";
}

window.addEventListener("mousemove", (event) => {
  parallax(event);
  // wobble(event);
});

// title.addEventListener("mouseleave", unwobble);
