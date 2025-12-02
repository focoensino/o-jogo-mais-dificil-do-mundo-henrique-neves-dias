var ladrao, diamante,  laser2,laser3,laser4,laser5,laser6,laser7,laser8, paredes;
var estadoJogo;

function setup() {
  createCanvas(400, 400);
  montarJogo();
  estadoJogo = 'parado';
}

function draw() {
  background(0);
  drawSprites();

  if (estadoJogo === 'parado') {
    textSize(20);
    fill('white');
    text('Pressione ESPAÇO para iniciar', 60, 180);

    if (keyDown('SPACE')) {
laser1.velocityY = 5;
laser2.velocityY = -5;
laser3.velocityY = 5;
laser4.velocityY = -5;
laser5.velocityY = 5;
laser6.velocityY = -5;      
laser7.velocityY = 5;      
laser8.velocityY = -5;      
estadoJogo = 'play';
    }
  }

  if (estadoJogo === 'play') {
    laser1.bounceOff(paredes);
    laser2.bounceOff(paredes);
    laser3.bounceOff(paredes);
    laser4.bounceOff(paredes);
    laser5.bounceOff(paredes);
    laser6.bounceOff(paredes);
    laser7.bounceOff(paredes);
    laser8.bounceOff(paredes);
    ladrao.bounceOff(paredes);

    if (keyDown('left')) {
      ladrao.x -= 4;
    } else if (keyDown('right')) {
      ladrao.x += 4;
    } else if (keyDown('up')) {
      ladrao.y -= 4;
    } else if (keyDown('down')) {
      ladrao.y += 4;
    }

    // Verifica colisão com lasers
    if (ladrao.isTouching(laser1) || ladrao.isTouching(laser2) ||ladrao.isTouching(laser3)||ladrao.isTouching(laser4)||ladrao.isTouching(laser5)||ladrao.isTouching(laser6)||ladrao.isTouching(laser7)||ladrao.isTouching(laser8)){
      estadoJogo = 'gameOver';
      fimDeJogo();
    }

    // Verifica se o ladrão chegou ao diamante
    if (ladrao.isTouching(diamante)) {
      estadoJogo = 'winner';
      fimDeJogo();
    }
  }

  if (estadoJogo === 'gameOver') {
    fimDeJogo()
    fill("white")
    textSize(18)
    text("vc perdeu vc é muito ruim perdedor🤣🤣",50,200)
  textSize(15)
  text('Precione R para reiniciar',100,250)
 
  if(keyDown('r')){
  estadoJogo = 'parado'  
  montarJogo()  
    
  }
  
  }

  if (estadoJogo === 'winner') {
  fimDeJogo()  
   textSize(30) 
    fill("white")
    text('parabens😐👍',50,200)
     textSize(15)
  text('Precione R para reiniciar',100,250)
   if(keyDown('r')){
  estadoJogo = 'parado'  
  montarJogo()   
  }
}
  
}
function montarJogo() {
  ladrao = createSprite(10, 200, 20, 20);
  ladrao.shapeColor = 'white';

  diamante = createSprite(370, 200, 20, 20);
  diamante.shapeColor = 'blue';

  laser1 = createSprite(100, 385, 25, 25);
  laser1.shapeColor = 'red';

  laser2 = createSprite(125, 20, 25, 25);
  laser2.shapeColor = 'red';

  laser3 = createSprite(150, 385, 25, 25);
  laser3.shapeColor = 'red';
  
  laser4 = createSprite(175, 20, 25, 25);
  laser4.shapeColor = 'red';
  
   laser5 = createSprite(200, 385, 25, 25);
  laser5.shapeColor = 'red';
  
     laser6 = createSprite(225, 20,25,25);
  laser6.shapeColor = 'red';
  
     laser7 = createSprite(250, 385, 25, 25);
  laser7.shapeColor = 'red';
  
     laser8 = createSprite(275,20,25,25);
  laser8.shapeColor = 'red';
  
  
  
  paredes = createEdgeSprites();
}

function fimDeJogo() {
  ladrao.remove();
  diamante.remove();
  laser1.remove();
  laser2.remove();
  laser3.remove();
  laser4.remove();
  laser5.remove();
  laser6.remove();
  laser7.remove();
  laser8.remove();
}