let paleta;

function preload() {
  let imagenPaleta = loadImage('img/paleta.png');
  paleta = new Paleta(imagenPaleta);
}

function setup() {
  createCanvas(800, 600);
  colorMode(RGB);
  background(255);
  frameRate(5);
}

function draw() {
   caos = mouseX / width;         // ← mouse controla el caos
  let oscilacion = lerp(20, 300, caos);
  noFill();
  let color = paleta.darColor();
  stroke(color);

  if (caos < 0.25) {
    dibujarLinea();   // ← acá está, es el primer modo
  } else if (caos < 0.5) {
    dibujarHorizontales(oscilacion);
  } else if (caos < 0.75) {
    dibujarCurvasLibres(oscilacion);
  } 
}

function dibujarLinea() {
  let color = paleta.darColor();
  stroke(color);
  noFill();

  // La línea empieza arriba y termina abajo
  let x = random(width);   // posición horizontal de origen

  beginShape();
  // Genera puntos intermedios con ondulación suave
  for (let y = 0; y <= height; y += 60) {
    let offsetX = x + random(-60, 60); // ← oscila suavemente
    curveVertex(offsetX, y);
  }
  endShape();
}

function dibujarHorizontales(osc) {
  let y = random(height);
  beginShape();
  for (let x = 0; x <= width; x += 40) {
    curveVertex(x, y + random(-osc, osc));
  }
  endShape();
}

function dibujarCurvasLibres(osc) {
  let x = random(width);
  let y = random(height);
  curve(
    x + random(-osc, osc), y + random(-osc, osc),
    x, y,
    x + random(-osc * 2, osc * 2), y + random(-osc * 2, osc * 2),
    x + random(-osc, osc), y + random(-osc, osc)
  );
}


function doubleClicked() {
  background(255);
  noLoop();
}

function mouseClicked() {
  loop();
}

function mousePressed() {
  if (mouseX > 0 && mouseX < 800 && mouseY > 0 && mouseY < 600) {
    strokeWeight(random(1, 7));
  }
}

class Paleta {
  constructor(imagen) {
    this.imagen = imagen;
  }
  darColor() {
    let x = int(random(this.imagen.width));
    let y = int(random(this.imagen.height));
    return this.imagen.get(x, y);
  }
}
