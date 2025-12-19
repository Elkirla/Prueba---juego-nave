const velocidad = 5;
(function() { 
    let enmenu = false;
    let menu;  
    let enanimacion = false;
    let posicionY = 0;
    let posicionX = 660;
    let dificultad = 1;
    let vidas= 5 ;
    let nivelenemigos; 
    let enemigosmatados = 0; 
    let ultimoDisparo = 0;
    let velocidaddisparo=1800; 
    let jugador = document.getElementById("player"); 
    let estadonave = document.getElementById("vidajugador"); 
    let gameboard = document.getElementById("gameboard");
    let todo = document.getElementById("todo"); 
    let hitbox = document.getElementById("hitbox"); 
    let enemigosenpantalla=0;
    let flinealdificultad=0.2; 
    let maxenemigos=8;
 
    const teclasPresionadas = {
        ArrowUp: false,
        ArrowDown: false,
        ArrowRight: false,
        ArrowLeft: false,
        ' ': false,
        w: false,
        a: false,
        s: false,
        d: false
    };
     
    document.addEventListener('DOMContentLoaded', function() {
        
        Inicio1();

        menu = document.getElementById("intro-2");  
        
        requestAnimationFrame(actualizarMovimiento);

    });
   
    function actualizarMovimiento() {
        if (!enanimacion) {
            // Movimiento vertical (W/S y flechas)
            if (teclasPresionadas.ArrowUp || teclasPresionadas.w) {
                if(posicionY>130){
                    posicionY -= velocidad;
                    jugador.style.top = posicionY + "px";
                    actualizarhitbox();
                }
            }
            if (teclasPresionadas.ArrowDown || teclasPresionadas.s) {
                if(posicionY<540){
                    posicionY += velocidad;
                    jugador.style.top = posicionY + "px";
                    actualizarhitbox();
                }
            }
            // Movimiento horizontal (A/D y flechas)
            if (teclasPresionadas.ArrowRight || teclasPresionadas.d) {
                if(posicionX<870) {
                    posicionX += velocidad;
                    jugador.style.left = posicionX + "px";
                    actualizarhitbox();
                }
            }
            if (teclasPresionadas.ArrowLeft || teclasPresionadas.a) {
                if(posicionX>450){
                    posicionX -= velocidad;
                    jugador.style.left = posicionX + "px";
                    actualizarhitbox();
                }
            }
        }
        requestAnimationFrame(actualizarMovimiento);
    }
 
    function actualizarhitbox(){
        hitbox.style.top = (posicionY + 24) + "px"; // Centrado vertical
        hitbox.style.left = (posicionX+20) + "px"; // Centrado horizontal
        hitbox.style.width = "1px";
        hitbox.style.height = "3px";
    }
    document.addEventListener("keydown", function(event) {
        const key = event.key.toLowerCase();
        
        if (key === " " && enmenu === true) {
            menu.style.display = "none";  
            enmenu = false;
            juego();
        } else if (key === " " && enmenu === false && enanimacion == false) {  
            if (!teclasPresionadas[' ']) { 
                teclasPresionadas[' '] = true;
                disparar();
            }
        }  
        
        // Mapear teclas WASD
        const mappedKey = (key === 'w' || key === 'a' || key === 's' || key === 'd') ? key : event.key;
        
        if (teclasPresionadas.hasOwnProperty(mappedKey)) {
            teclasPresionadas[mappedKey] = true;
            velocidad;
        }
    });
    
    document.addEventListener("keyup", function(event) {
        const key = event.key.toLowerCase();
        const mappedKey = (key === 'w' || key === 'a' || key === 's' || key === 'd') ? key : event.key;
        
        if (teclasPresionadas.hasOwnProperty(mappedKey)) {
            teclasPresionadas[mappedKey] = false;
        }
    });

    async function Inicio1() {  
        
        const intro = document.getElementById("intro-1");
        const p1 = document.getElementById("p1");
        const p2 = document.getElementById("p2");
        const p3 = document.getElementById("p3");
        const p4 = document.getElementById("p4");
        const p5 = document.getElementById("p5");
        const p6 = document.getElementById("p6");
    
        await esperar(0.6);
        p1.style.color = "green";
    
        await esperar(0.2);
        p2.style.color = "green";
    
        await esperar(0.4);
        p3.style.color = "green";
    
        await esperar(0.6);
        p4.style.color = "green";
    
        await esperar(0.3);
        p5.style.color = "green";
    
        await esperar(0.2);
        p6.style.color = "green"; 
        await esperar(0.1);
        intro.style.display = "none"; 
        Inicio2();
    }

    async function Inicio2() {
        const menu1 = document.getElementById("menu1");
        const menu2 = document.getElementById("menu2");
        const menu3 = document.getElementById("menu3");   
        const menu4 = document.getElementById("menu4");

        menu.style.display = "block";

        await esperar(0.2);
        menu1.style.color = "green";
        await esperar(0.2);
        menu2.style.color = "green";
        await esperar(0.1);
        menu3.style.color = "green";
        await esperar(0.2);
        menu4.style.color = "green"; 

        enmenu = true;
        
    }

    async function juego() {
        let text1 = document.getElementById("pregame");
        let saltarAnimacion = false;
        jugador.src="assets/imagenes/Nave_0001.png";
        hitbox.height=10+"px";
        hitbox.width=10+"px";

        enanimacion = true;
    
        function manejarSkip(e) {
            if (e.key === ' ') {
                saltarAnimacion = true;
            }
        }
    
        await esperar(1);
        
        text1.style.display = "block";
        const paragraphs = text1.querySelectorAll("p");
        
        // Almacenar textos originales
        paragraphs.forEach(p => {
            p.dataset.original = p.textContent;
            p.style.visibility = "hidden";
            p.textContent = "";
        });
    
        document.addEventListener('keydown', manejarSkip);
    
        async function typeWriter(element, text, delay) {
            element.textContent = "";
            element.style.visibility = "visible";
            
            for (let i = 0; i < text.length; i++) {
                if(saltarAnimacion) {
                    element.textContent = text;
                    return;
                }
                element.textContent += text.charAt(i);
                await esperar(delay);
            }
        }
    
        // Bucle de animación principal
        for (let i = 0; i < paragraphs.length; i++) {
            await typeWriter(paragraphs[i], paragraphs[i].dataset.original, 0.05);
            
            if(saltarAnimacion) {
                // Rellenar párrafos restantes
                for(let j = i + 1; j < paragraphs.length; j++) {
                    paragraphs[j].style.visibility = "visible";
                    paragraphs[j].textContent = paragraphs[j].dataset.original;
                }
                break;
            }
            
            if(!saltarAnimacion) await esperar(0.3);
        }
    
        document.removeEventListener('keydown', manejarSkip);
    
        // Saltar espera final si fue necesario
        if(!saltarAnimacion) await esperar(2);
        text1.style.display = "none";
    
        // Continuación del flujo del juego
        await esperar(0.5);
        gameboard.style.display = "block";
        puntaje.style.display = "block";
        await esperar(0.5);
        amenaza.style.display = "block";
    
        await esperar(0.5);
        jugador.style.display = "block";
        estadonave.style.display = "block";
    
        // Animación de entrada del jugador
        for (let i = 560; i >= 400; i -= 4) { 
            if(saltarAnimacion) {
                jugador.style.top = "400px";
                posicionY = 400; // Agregar esta línea
                actualizarhitbox(); // Agregar esta línea
                break;
            }
            posicionY = i; // Agregar esta línea
            jugador.style.top = i + "px";  
            actualizarhitbox(); // Ya existe
            await esperar(0.05);   
        } 
        await esperar(0.5);
        estadonave.innerHTML="Nave al - "+(vidas*100)/5; 
        SpawnearEnemigos(dificultad*1.2, 1); 
        SpawnearEnemigos(dificultad*1.2, 1); 
        SpawnearEnemigos(dificultad*1.2, 1);  
    
        enemigosenpantalla = 3;
        enanimacion = false;
        
        radio.style.display = "block"; 
        posicionY = 400; 
        
        // Bucle de spawn de enemigos
        await esperar(2);


        if(enemigosenpantalla <= maxenemigos) {
            while(true) {
                if(dificultad < 2) {
                    nivelenemigos = 1;
                } else if(dificultad < 6) {
                    nivelenemigos = 2;
                } else {
                    nivelenemigos = 3;
                }
    
                const intervalo = dificultad < 4 
                    ? Math.floor(Math.random() * 3) + 2 
                    : Math.floor(Math.random() * 2) + 1;
                
                SpawnearEnemigos(
                    dificultad < 4 ? dificultad : Math.floor(Math.random() * 3) + 2,
                    nivelenemigos
                );
                
                await esperar(intervalo);
            }
        }
    }

    async function disparar() {

        const ahora = Date.now(); 
        if (ahora - ultimoDisparo < velocidaddisparo) return;


        if (dificultad < 4) {
            velocidaddisparo = Math.max(200, 1800 - (dificultad * 400)); 
        } else {
            velocidaddisparo = 200;
        }
     
        ultimoDisparo = ahora;
        
        const proyectil = document.createElement("div");
        proyectil.className = "proyectil";
        document.body.appendChild(proyectil);
        
        proyectil.style.left = (posicionX + 12) + "px";
        proyectil.style.top = (posicionY - 13) + "px";
        
        const intervalo = setInterval(() => {
            const currentTop = parseInt(proyectil.style.top);
            proyectil.style.top = (currentTop - 10) + "px";
            
            document.querySelectorAll('.enemigo1, .enemigo2').forEach(enemigo => {
                if (detectarColision(proyectil, enemigo) && !enemigo.dataset.muerto) {
                    enemigo.dataset.muerto = "true"; 
                    enemigo.style.animation = "none";
                    
                    // Mostrar animación de daño
                    const nivel = enemigo.dataset.level || 1;
                    if (nivel == 1) {
                        enemigo.src = "assets/imagenes/Pulpito_0004-daño.png";
                        proyectil.remove();
                    } else if (nivel == 2) {
                        enemigo.src = "assets/imagenes/Angel_0004-daño.png";
                        proyectil.remove();
                    }
                    
                    setTimeout(() => {
                        if (proyectil.parentNode) proyectil.remove();
                        if (enemigo.parentNode) {
                            enemigo.remove();
                            enemigosenpantalla--;
                            enemigosmatados++;
                            dificultad = CalcularDificultad(enemigosmatados);
                            mostrardatos();
                        }
                    }, 400);
                }
            });
            
            if (currentTop < 23 || !document.body.contains(proyectil)) {
                clearInterval(intervalo);
                if (proyectil.parentNode) proyectil.remove();
            }
        }, 20);
    }

    function mostrardatos(){
        let puntaje = document.getElementById("puntaje");
        let amenaza = document.getElementById("amenaza");
        let radio = document.getElementById("radio");
        
     
        puntaje.innerHTML = "-" + Math.floor(enemigosmatados*17) + "p";  
        
        switch(dificultad){
            case 1:
                amenaza.innerHTML = "Amenaza- 10%"; 
                break;
            case 2:
                amenaza.innerHTML = "Amenaza- 20%";
                radio.innerHTML = ">se detectaron presencia de Angeles, tener precaución";
                break;
             case 3:
               amenaza.innerHTML = "Amenaza- 50%"; 
               break;
            case 4:
                amenaza.innerHTML = "Amenaza- 70%";
                radio.innerHTML = ">Sobrecalentando motores al 200% ";
                break;
            case 5:
               amenaza.innerHTML = "Amenaza- 80%"; 
               break;
            case 6:
                amenaza.innerHTML = "Amenaza- 99%";
                radio.innerHTML = ">se han detectado ojos rojos en camino, se perdio toda esperanza";
                break;
            case 8:
                amenaza.innerHTML = "Amenaza- 101%";
                radio.innerHTML = "_no.signal_";
                break;
            
        } 
    }

    function CalcularDificultad(enemigoseliminados) {
        if(dificultad <= 4){
            dificultad = Math.round(enemigoseliminados * flinealdificultad);
        }
        if(dificultad >= 4){
            if (enemigoseliminados >= 60 && enemigoseliminados <= 70){
                dificultad = 5;
                maxenemigos = 9; 
                gameboard.style.background = "linear-gradient(to top, rgb(10, 0, 0), rgb(0, 0, 0)";
            } else if(enemigoseliminados > 70 && enemigoseliminados <= 80){
                dificultad = 6;  
                gameboard.style.background = "linear-gradient(to top, rgb(14, 0, 0), rgb(0, 0, 0)";
            } else if(enemigoseliminados > 80 && enemigoseliminados <= 120){
                dificultad = 7;  
                gameboard.style.background = "linear-gradient(to top, rgb(18, 0, 0), rgb(0, 0, 0)";
            } else if(enemigoseliminados > 120){
                dificultad = 8;  
                maxenemigos = 12; 
                gameboard.style.background = "linear-gradient(to top, rgb(19, 0, 0), rgb(0, 0, 0)";
            }
        }
        
        return dificultad;
    }
 
function animateEnemyPingPong(enemy, startX, distance, duration) {
    let startTime = null; 
    
    function move(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = (elapsed % duration) / duration;
        
        let newX;
        if (progress < 0.5) {
            newX = startX + (distance * (progress * 2));
        } else {
            newX = startX + (distance * (2 - progress * 2));
        }
        
        enemy.style.left = `${newX}px`;
        requestAnimationFrame(move);
    }
    
    requestAnimationFrame(move);
}

// Modifica la función SpawnearEnemigos
async function SpawnearEnemigos(numero, nivel) {
    const contenedor = document.getElementById("contenedor-enemigos");
    const cantidadEnemigos = Math.round(numero);

    // Verificar límite antes de spawnear
    if (enemigosenpantalla >= maxenemigos) return;
    
    // Calcular cuántos se pueden spawnear sin exceder el límite
    const espaciosDisponibles = maxenemigos - enemigosenpantalla;
    const cantidadSpawn = Math.min(cantidadEnemigos, espaciosDisponibles);

    for (let i = 0; i < cantidadSpawn; i++) {
        const img = document.createElement("img");
        img.alt = `Enemigo nivel ${nivel}`;
        img.style.position = "absolute";
        img.style.left = "420px";

        const lineaVertical = Math.random() < 0.5 ? '30px' : '95px';
        let posinicial = Math.floor(Math.random() * 250) + 400;

        switch(nivel) {
            case 1:
                img.src = "assets/imagenes/Enemigo1.png";
                img.dataset.level = 1;
                img.style.height=100+"px";
                img.style.width=100+"px";
                img.className = "enemigo1"; 
                img.style.top = lineaVertical; 
                animateEnemyPingPong(img, posinicial, 235, 6000); 
                iniciarDisparosEnemigo(img, 2000, 1); 
                enemigosenpantalla++;
                animarenemigo(img, 1);
                break;

            case 2:
                let queenemigospawnearcase2 = Math.floor(Math.random() * 2) + 1; 
                if (queenemigospawnearcase2 == 1) {
                    img.src = "assets/imagenes/Enemigo1.png";
                    img.dataset.level = 1;  
                    img.style.height=100+"px";
                    img.style.width=100+"px";
                    img.className = "enemigo1";
                    img.style.top = lineaVertical; 
                    animateEnemyPingPong(img, posinicial, 235, 6000);
                    if (dificultad < 4) {
                        iniciarDisparosEnemigo(img, 1800); 
                    } else {
                        const intervalo = 1000 * (Math.floor(Math.random() * 3) +1);
                        iniciarDisparosEnemigo(img, intervalo, 1); 
                    } 
                    enemigosenpantalla++;
                    animarenemigo(img, 1);
                } else {
                    img.src = "assets/imagenes/Enemigo2.png";
                    img.dataset.level = 2; 
                    img.className = "enemigo1";
                    img.style.top = lineaVertical;
                    animateEnemyPingPong(img, posinicial, 235, 8500);
                    if (dificultad < 4) {
                        iniciarDisparosEnemigo(img, 1500, 2); // Añadir tercer parámetro
                    } else {
                        const intervalo = 1000 * (Math.floor(Math.random() * 3) +1);
                        iniciarDisparosEnemigo(img, intervalo, 2); 
                    }
                    enemigosenpantalla++; 
                    animarenemigo(img, 2);
                } 
                break;
                case 3:
                    let queenemigospawnearcase3 = Math.floor(Math.random() * 20) + 1; 
                    if (queenemigospawnearcase3 >= 1 && queenemigospawnearcase3 <= 8) {
                        img.src = "assets/imagenes/Enemigo1.png";
                        img.dataset.level = 1;
                        img.style.height=100+"px";
                        img.style.width=100+"px";
                        img.className = "enemigo1";
                        img.style.top = lineaVertical; 
                        animateEnemyPingPong(img, posinicial, 235, 6000);
                        if (dificultad < 4) {
                            iniciarDisparosEnemigo(img, 1800); 
                        } else {
                            const intervalo = 1000 * (Math.floor(Math.random() * 3) +1);
                            iniciarDisparosEnemigo(img, intervalo, 1); 
                        } 
                        enemigosenpantalla++;
                        animarenemigo(img, 1);
                    } else if (queenemigospawnearcase3 > 8 && queenemigospawnearcase3 <= 18){

                        img.src = "assets/imagenes/Enemigo2.png";
                        img.dataset.level = 2;
                        img.className = "enemigo1";
                        img.style.top = lineaVertical;
                        animateEnemyPingPong(img, posinicial, 235, 8500);
                        if (dificultad < 4) {
                            iniciarDisparosEnemigo(img, 1500, 2); // Añadir tercer parámetro
                        } else {
                            const intervalo = 1000 * (Math.floor(Math.random() * 3) +1);
                            iniciarDisparosEnemigo(img, intervalo, 2); 
                        }
                        enemigosenpantalla++;
                        animarenemigo(img, 2);
                    }else if (queenemigospawnearcase3 == 20 || queenemigospawnearcase3 == 19){
                        img.onerror = function() {
                            this.style.display = "none";
                        };
                        img.style.position = "absolute";
                        img.style.height = "120px";  
                        img.style.width = "120px";
                        img.style.top = "65px"; 
                        img.className = "ojo";
                        let fps=0.2;
                        let xposojo=Math.floor(Math.random() * 450) + 400;
                        if(dificultad==8){
                            xposojo=posicionX;
                        }
                        
                        img.style.left = xposojo + 'px';
                        contenedor.appendChild(img);
                        enemigosenpantalla++;
                        img.src = "assets/imagenes/0001-intro-1.png";
                        await esperar(fps);
                        img.src = "assets/imagenes/0002-intro-2.png";
                        await esperar(fps);
                        img.src = "assets/imagenes/0003-intro-3.png";
                        await esperar(fps);
                        img.src = "assets/imagenes/0004-intro-4.png";
                        await esperar(fps);
                        img.src = "assets/imagenes/0005-intro-5.png";
                        await esperar(fps);
                        img.src = "assets/imagenes/0006-intro-6.png";
                        await esperar(fps);
                        img.src = "assets/imagenes/0007-intro-7.png";
                        await esperar(fps);;

                        for (let f = 0; f <= 4; f++) {
                        img.src = "assets/imagenes/0008-bucle-predisparo-1.png";
                        await esperar(fps);
                        img.src = "assets/imagenes/0009-bucle-predisparo-2.png";
                        await esperar(fps);
                        } 

                            cañonazo(xposojo, fps); 
                            
                        for (let f = 0; f <= 12; f++) {
                            img.src = "assets/imagenes/0010-disparo-1.png";
                            await esperar(fps);
                            img.src = "assets/imagenes/0011-disparo-2.png";
                            await esperar(fps);
                            }
                        await esperar(fps+0.5); 
                        img.src = "assets/imagenes/0012-desaparición.png";
                        await esperar(fps+1);
                        img.src = "assets/imagenes/0003-intro-3.png";
                        await esperar(fps);
                        img.src = "assets/imagenes/0002-intro-2.png";
                        await esperar(fps);
                        img.src = "assets/imagenes/0001-intro-1.png";

                      setTimeout(() => {
                      if (img.parentNode) {
                      img.style.display = "none"; // Ocultar primero
                      img.parentNode.removeChild(img); // Eliminar del DOM
                      }
                      enemigosenpantalla--;
                      }, 100);
                        await esperar(fps); 
                      
                    }
                    break;
        }
        contenedor.appendChild(img); 
         
    }
}
async function animarenemigo(enemy, nivel) {
    let fps;
    switch(nivel){
       
        case 1:
            fps=0.3;
            for(a=1; a<2;){
                enemy.src = "assets/imagenes/enemigo1.png";
                await esperar(fps);
                enemy.src = "assets/imagenes/Pulpito_0002.png";
                await esperar(fps);
                enemy.src = "assets/imagenes/Pulpito_0003.png";
                await esperar(fps); 
            }
            break;
        case 2:
            fps=0.2;
            for(a=1; a<2;){
                enemy.src = "assets/imagenes/enemigo2.png";
                await esperar(fps);
                enemy.src = "assets/imagenes/Angel_0003.png";
                await esperar(fps);
                enemy.src = "assets/imagenes/Angel_0001.png";
                await esperar(fps);  
                enemy.src = "assets/imagenes/enemigo2.png";
                await esperar(fps+0.2);
            }
            break; 
    }
}
async function cañonazo(xposojo, fps) {
    const contenedor = document.getElementById("blast");
    const img = document.createElement("img");
    img.style.zIndex = "999";
    img.style.width = "90px";
    img.style.height = "440px"; 
    img.style.position = "absolute";
    img.style.left = `${xposojo+16}px`; 
    img.style.top = "130px";
    contenedor.appendChild(img);
 
    img.src = "assets/imagenes/Blaster_0001-Inicio.png";
    await esperar(fps);
    img.src = "assets/imagenes/Blaster_0004-desparición.png";
    await esperar(fps);
    for (let f = 0; f <= 14; f++) {
        img.src = "assets/imagenes/Blaster_0002-bucle-1.png";
        await esperar(0.08);
        
        // Comprobar colisión con el jugador
        if (detectarColision(img, jugador)) {
            vidas = 0; // Instakill ya que es un ataque poderoso
            actualizarvida(); // Esto llamará a gameOver() automáticamente
            break; // Salir del bucle si hay colisión
        }
        
        img.src = "assets/imagenes/Blaster_0003-bucle-2.png";
        await esperar(0.08);
        
        // Comprobar colisión nuevamente para el segundo frame de la animación
        if (detectarColision(img, hitbox)) {
            vidas = 0;
            actualizarvida();
            break;
        }
    }
 
    await esperar(fps * 2);  
    img.src = "assets/imagenes/Blaster_0004-desparición.png";
    await esperar(fps);
    img.src = "assets/imagenes/Blaster_0001-Inicio.png";
    await esperar(fps);
    img.remove();
}
 
function iniciarDisparosEnemigo(enemy, intervalo, nivelproyectil=1) {
    if(vidas>0){
    const disparoInterval = setInterval(() => {
        if (!document.body.contains(enemy)) {
            clearInterval(disparoInterval);
            return;
        }
        crearProyectilEnemigo(enemy, nivelproyectil);
    }, intervalo);
  }
}

function crearProyectilEnemigo(enemy, nivelproyectil) {
    const proyectil = document.createElement("img");
    
    switch(nivelproyectil) {
        case 1:
            proyectil.src = "assets/imagenes/proyectil1.png";
            break;
        case 2:
            proyectil.src = "assets/imagenes/proyectil2.png"; 
           break;
        default:
            proyectil.src = "assets/imagenes/proyectil1.png";
    }
    
    proyectil.className = "proyectil-enemigo";
    proyectil.style.position = "absolute";
    
    const enemyRect = enemy.getBoundingClientRect();
    proyectil.style.left = `${enemyRect.left + enemyRect.width/2 - 10}px`; 
    proyectil.style.top = `${enemyRect.top + enemyRect.height}px`;
    
    document.body.appendChild(proyectil);
    animarProyectilEnemigo(proyectil);
}

function animarProyectilEnemigo(proyectil) {
    const startY = parseInt(proyectil.style.top);
    const startTime = Date.now();
    
    function actualizar() {
        if (!document.body.contains(proyectil)) return;
        
        const tiempoTranscurrido = Date.now() - startTime;
 
        const nuevaY = startY + tiempoTranscurrido * 0.3; 
        proyectil.style.top = `${nuevaY}px`;
         
        if (detectarColision(proyectil, hitbox)) {
            proyectil.remove(); 
            vidas--;
            actualizarvida();
            return;
        }
        if (nuevaY > 610) {
            proyectil.remove();
            return;
        }
        
        requestAnimationFrame(actualizar);
    }
    requestAnimationFrame(actualizar);
}
async function actualizarvida(){
if(vidas>0){
    estadonave.innerHTML="Nave al - "+(vidas*100)/5;
    jugador.src="assets/imagenes/Nave_0002-Daño.png"
    await esperar(0.1);
    jugador.src="assets/imagenes/Nave_0001.png"
      
}else{
    gameOver();
}
}

function detectarColision(a, b) { 
    const aRect = a === hitbox ? hitbox.getBoundingClientRect() : a.getBoundingClientRect();
    const bRect = b === hitbox ? hitbox.getBoundingClientRect() : b.getBoundingClientRect();
    
    return !(aRect.bottom < bRect.top ||
           aRect.top > bRect.bottom ||
           aRect.right < bRect.left ||
           aRect.left > bRect.right);
} 
 

async function gameOver() { 
    let jugadorfalso = document.getElementById("jugador-gameover");
    jugadorfalso.style.top = posicionY + "px";
    jugadorfalso.style.left = posicionX + "px";
    jugadorfalso.src = "assets/imagenes/Nave_0001.png";
    enanimacion = true;
    todo.style.display = "none";
    jugadorfalso.style.display = "block"; // Forzar visibilidad

    await esperar(1.6);
    jugadorfalso.src = "assets/imagenes/Nave_0003-Preexplosión.png";
    await esperar(0.2);
    jugadorfalso.src = "assets/imagenes/Nave_0004-preexplosión.png";
    await esperar(0.1);
    jugadorfalso.src = "assets/imagenes/Nave_0005-Preexplosión.png";
    await esperar(0.1);
    jugadorfalso.src = "assets/imagenes/Nave_0006-Preexplosión.png";
    await esperar(0.1);
    jugadorfalso.src = "assets/imagenes/Nave_0007-explosión.png";
    await esperar(0.2);
    jugadorfalso.src = "assets/imagenes/Nave_0008-explosión.png";
    await esperar(0.2);
    jugadorfalso.src = "assets/imagenes/Nave_0007-explosión.png";
    await esperar(0.2);
    jugadorfalso.src = "assets/imagenes/Nave_0009-desaparición.png"; 
    await esperar(0.2);
    jugadorfalso.src = "assets/imagenes/Nave_0010-desaparición.png"; 
    jugadorfalso.style.display = "none";
    await esperar(0.5); // Esperar más antes de recargar
    
    location.reload();
}

function esperar(segundos) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve();
        }, segundos * 1000);
    });
}
})();