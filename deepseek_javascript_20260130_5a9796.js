const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cron = require('node-cron');
const fs = require('fs');

// ================= CONFIGURACIÓN =================
const BOT_TOKEN = process.env.BOT_TOKEN || '8205885273:AAFm6oRW7Vpyd68vVecXr7mg3GMuzbGcZOI';
const PORT = process.env.PORT || 3000;

// Inicializar bot
const bot = new TelegramBot(BOT_TOKEN, { polling: true });

// Inicializar base de datos
const db = new sqlite3.Database('./database.db');

// Crear tabla de usuarios
db.run(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER UNIQUE,
    username TEXT,
    first_name TEXT,
    mensaje_actual INTEGER DEFAULT 1,
    ultimo_envio DATETIME,
    activo BOOLEAN DEFAULT 1,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// ================= MENSAJES =================
const mensajes = [
  {
    // Mensaje 1 - Inmediato
    texto: `Tu perfil es: EL CONSTRUCTOR EN ZONA DE RIESGO

¿Qué significa?

Dejaste la seguridad del sueldo fijo porque querías más.
Pusiste tus ahorros (y tu tranquilidad) en el negocio.

Sabes hacia dónde quieres ir...
Pero el CÓMO te está matando.

Trabajas más horas que cuando eras empleado.
Los números bailan de mes a mes.
Y a veces piensas: "¿Hice bien en renunciar?"

La respuesta corta: SÍ.

La larga: Estás en tierra de nadie.

Esa zona incómoda entre "empleado que cobra fijo el 10 de cada mes" y "dueño que duerme tranquilo porque el negocio funciona solo".

El 73% de emprendedores está exactamente donde vos.

La diferencia entre los que vuelven a buscar empleo en 2 años y los que escalan está en 5 decisiones clave.

Te las voy a mostrar.

📥 Primero descarga esto:`,
    boton: {
      texto: "📥 Descargar PDF",
      url: "https://angeltorres.com.ar/cincoerrores/"
    }
  },
  {
    // Mensaje 2 - 24h después
    texto: `Hola 👋, ¿bajaste el PDF de ayer?

Si no lo hiciste, hazlo ahora:
👉 https://angeltorres.com.ar/cincoerrores/

Hoy vamos directo al Error #1:

🔴 "Mezclar tus finanzas personales con las del negocio"

Sé que suena obvio.
Pero el 82% lo hace igual.

Y no hablo solo de meter la mano en la caja para pagar el almuerzo.

Hablo de ESTO:

❌ No te pagas un sueldo fijo todos los meses
❌ Si sobra dinero, te la llevas (y el mes que viene te falta)
❌ Usas la tarjeta del negocio para gastos personales "temporales"
❌ No sabes cuánto NECESITA el negocio vs cuánto tu necesitas

¿Resultado?

→ El negocio nunca crece porque vive descapitalizado
→ Vives con estrés permanente
→ No sabes si vas a llegar a fin de mes
→ Tu familia te pregunta "¿cuándo va a mejorar?" y no tienes respuesta

La solución NO es ganar más.
Es ORDENAR lo que ya ganas.

Historia de mi cliente:

Marcos, ferretería en Rosario.
Facturaba $850k/mes.
Pero vivía con la sensación de estar siempre "justo".

Le dije:
"A partir de mañana te pagas $200k fijos. Como sueldo. Y no tocas más caja."

Me miró como si estuviera loco.

"¿Y si necesito más para vivir?"
"Aguantas hasta el mes que viene. Como cualquier empleado."

Lo hizo.

4 meses después:

✅ Tenía $320k ahorrados (primera vez en 6 años)
✅ Sabía exactamente cuánto necesitaba para vivir
✅ El negocio creció porque dejó de "robarle" capital
✅ Durmió tranquilo por primera vez desde que emprendió

No era problema de facturación.
Era problema de SISTEMA.

Pregunta honesta:

¿Te pagas un sueldo FIJO todos los meses?
¿Sabes cuánto necesita el negocio para funcionar sin morir?

Si la respuesta es NO...
Ese es tu Error #1.

Y es el que te está fundiendo lento.

Mañana te muestro la solución exacta.

Un sistema probado que usan empresas de $10M/año.
Pero adaptado para PYMES como la tuya.

4 pasos simples.
10 minutos para configurarlo.

Nos leemos 👊

— Ángel`,
    boton: null
  },
  {
    // Mensaje 3 - 48h después
    texto: `Hola 👋 de nuevo, vamos al hueso.

Ayer te hablé del Error #1 (mezclar finanzas).

Hoy te doy la solución:

🔧 SISTEMA DE 6 BILLETERAS

No es complejo.
No necesitas contador.
Necesitas 10 minutos para configurarlo.

Cada vez que entra plata al negocio...
La dividís AUTOMÁTICAMENTE en 6 "billeteras".

(Pueden ser cuentas separadas o un Excel, da igual)

📊 Ejemplo Básico con $600k/mes:

1️⃣ Impuestos (12%) → $72k
2️⃣ Empleados (20%) → $120k
3️⃣ Proveedores (35%) → $210k
4️⃣ Gastos fijos (18%) → $108k
5️⃣ **TU SUELDO (10%)** → $60k
6️⃣ Mejoras/Ahorro (5%) → $30k

¿Ves el #5?
Ese eres tu 

No "lo que sobra".
No "si alcanza".

Un porcentaje FIJO.

Y si necesitas más para vivir, solo hay 2 opciones:

A) Aumentas la facturación del negocio
B) Bajás tus gastos personales

Pero NO tocas las otras billeteras.

¿Por qué?

Porque si robas de "Proveedores" para pagar tu tarjeta...
El mes que viene no tienes stock.

Si robas de "Mejoras"...
El negocio nunca escala.

Si robas de "Impuestos"...
el gobierno y sus impuestos ni te digo lo que te harán...

Este sistema lo usan:

→ Profit First (bestseller mundial)
→ 70% de empresas que facturan +$10M/año
→ Yo desde 2015 (nunca más me quedé sin dinero)

Es que no es magia es simple lógica aplicada

Patricia, dietética en Córdoba.

Antes: "No sé si voy a poder pagar el alquiler este mes"

Después de implementar esto:

✅ Sueldo fijo de $110k mensuales
✅ Ahorró $240k en 7 meses
✅ Abrió una segunda sucursal
✅ Contrató a su primera empleada full-time

Todo en menos de 1 año.

Misma facturación.
Diferente SISTEMA.

Ahora la pregunta:

¿Sabes exactamente qué % de tus ingresos va a cada cosa?

Si NO sabes...
Estás volando a ciegas.

Y en algún momento te vas a estrellar.

Mañana te cuento el Error #2.
(Este te va a doler)

Pero también te voy a mostrar TODO lo que tengo para ayudarte.

Nos vemos 🔥

— Ángel`,
    boton: null
  },
  {
    // Mensaje 4 - 72h después
    texto: `Hola 👋, hoy toca el error que MÁS duele.

Error #2:

🔴 "Creer que nadie puede hacer las cosas como tu"

Este es el que te tiene trabajando 13 horas diarias.

El que hace que no puedas tomarte vacaciones.

El que convirtió tu negocio en una cárcel con tu nombre.

Déjame adivinar:

❌ Atiendes aunque haya empleados
❌ Revisas todo antes de que salga
❌ Si falta alguien, te toca cubrir
❌ No confías en que otros tomen decisiones
❌ "Si lo hago yo, sale bien"

Tienes razón.

Pero...

¿Cuánto vale tu negocio si tú no estás?

**$0.**

Porque no es un negocio.
Es un EMPLEO que vos mismo te creaste.

Y encima sin vacaciones pagas.
Ni aguinaldo.
Ni obra social.

Lucas, parrilla en Palermo.
Trabajaba 14 horas, 6 días por semana.
Facturaba $1.4M/mes.

Pero no podía irse.
Ni un día.

Le pregunté:
"¿Qué pasa si te enfermas 3 semanas?"

Silencio.

Sabía la respuesta: **no sé.**

Implementamos delegación en 90 días:

1️⃣ Escribió TODO lo que hace 
2️⃣ Eligió a su empleado más responsable
3️⃣ Delegó 3 tareas por semana (empezando por las simples)
4️⃣ Creó "Hoja de Decisiones" (qué puede decidir solo, qué consultar)

Resultado:

✅ Se tomó 12 días de vacaciones (primeras en 5 años)
✅ El negocio siguió funcionando
✅ Las ventas NO bajaron
✅ El empleado creció (pidió aumento y se lo dio)

No fue magia.
Fue ese poco de orden 

Ahora escúchame bien:

Si sigues así...
En 2 años vas a estar igual.

Porque el negocio no puede crecer más allá de tus horas disponibles.

Y tu no tienes más horas.

La solución NO es trabajar más.
Es **delegar correctamente.**

Pero para eso necesitas:

→ Sistemas claros
→ Procedimientos por escrito
→ Métricas que te digan si funciona

Y acá viene lo bueno:

Tengo todo eso listo para ti.

Un programa completo con:

✅ Sistema de 6 Billeteras (calculadora + plantillas descargables)
✅ Guía de Delegación Efectiva (paso a paso en 90 días)
✅ Estudio de Mercado Interactivo (para no adivinar qué quiere el cliente)
✅ Plan de Liderazgo 4 semanas (empleados productivos, no decorativos)
✅ Gestión del Capital Humano (dejar de ser tirano, ser líder)
✅ 6 módulos completos + herramientas descargables

Normalmente vale **$147 USD.**

Pero si llegaste por este diagnóstico de Telegram...

**Te lo doy a $97 USD.**

¿Por qué?

Porque quiero que arranques YA.
No el mes que viene cuando "tengas más tiempo". o mañana cuando tenga más tiempo, la isla de las excusas ya está llena y sabes qué? ese "mañana" es hoy y es el mismo que te dijiste ayer 

Esta oferta es SOLO para usuarios de Telegram.
No está en mi web pública.

Y tiene fecha de vencimiento.

Si esperas...
Vuelve a $147.

Pero si entras hoy:

→ Acceso inmediato a todo el contenido
→ Herramientas Interactuables desde el movil
→ Acceso free a todas la actualizaciones futuras

Tú decides 

¿Seguís estancado?
¿O arrancas?

Nos vemos 👊

— Ángel

PD: Mañana te cuento por qué algunos dueños SÍ logran salir de la operación... y otros se funden tratando.`,
    boton: {
      texto: "🔥 Ver Oferta Exclusiva",
      url: "https://angeltorres.com.ar/marketing-para-pymes-oferta/"
    }
  },
  {
    // Mensaje 5 - 96h después
    texto: `Te cuento algo que nadie te dice en los cursos de "mentalidad millonaria".

La diferencia entre los que escalan y los que cierran NO es:

❌ Pasión
❌ Esfuerzo
❌ Ganas

Es Una estrategía clara, una punto en el horizonte, muchos se abruman por querer hacer y no saber y eso lo sé perfectamente porque era de esos

Te doy un ejemplo brutal:

Dos almacenes en el mismo barrio.

**Almacén A:**
→ El dueño llega a las 7am
→ Atiende, repone, cobra, hace pedidos, limpia
→ Cierra a las 9pm, reventado
→ Factura $700k/mes
→ No puede tomarse ni un domingo

**Almacén B:**
→ El dueño llega a las 11am
→ Revisa números, habla con proveedores, planifica
→ Se va a las 5pm
→ Factura $1.1M/mes
→ Se fue 20 días a Brasil el mes pasado

¿Diferencia?

**Almacén A:** El dueño ES el negocio
**Almacén B:** El dueño TIENE un negocio

El dueño B tiene:

✅ Manual de tareas (cualquier empleado sabe qué hacer)
✅ Tareas de apertura/cierre
✅ Sistema de stock automatizado
✅ Métricas diarias (sabe si gana o pierde en tiempo real)

No trabaja más.
Trabaja DISTINTO.

Y su negocio vale 4x más.

Porque si mañana lo quiere vender...
Funciona sin él.

Te pregunto:

**¿Tu negocio funciona sin ti?**

Si la respuesta es NO...
No tienes un negocio.
tienes un empleo mal pago.

La buena noticia:
Esto se arregla en 90 días.

Pero necesitás la estructura.

Y yo te la doy completa:

**$97 USD** (exclusivo Telegram, normalmente $147)

Incluye:

✅ Sistema de 6 Billeteras
✅ Delegación Efectiva
✅ Estudio de Mercado
✅ Liderazgo Práctico
✅ Gestión de Capital Humano
✅ + Herramientas descargables

No te voy a presionar.

Pero sí te voy a decir algo directo:

**Si no cambiás el CÓMO hacés las cosas...**
**Los resultados van a seguir siendo los mismos.**

O peores.

Porque el mercado no te espera.

Tu decides

Mañana es el último día de esta oferta.

Nos leemos 🔥

— Ángel`,
    boton: {
      texto: "🎯 Acceder al Programa",
      url: "https://angeltorres.com.ar/marketing-para-pymes-oferta/"
    }
  },
  {
    // Mensaje 6 - 120h después
    texto: `Se termina.

Hoy a las 23:59hs se cierra la oferta de $97 USD.

Mañana vuelve a $147.
Sin excepciones.

No te voy a contar más historias.
No te voy a dar más ejemplos.

Ya sabes lo que necesitas.

Tieness 2 opciones:

**A) Entras hoy:**
→ $97 USD (podés pagar en 2 cuotas si necesitas)
→ Acceso inmediato
→ Empiezas mañana
**B) No entras:**
→ Todo bien
→ Pero en 6 meses no me escribas diciendo "me arrepiento"

Porque te lo dije.

Y porque dentro de 6 meses...
Vas a seguir igual.

O peor.

Trabajando 12 horas.
Sin saber si vas a llegar a fin de mes.
Con miedo de que esto no funcione.
Pensando si no habrías estado mejor quedándote en tu laburo anterior.

**O...**

Podés tomar la decisión hoy.

Implementar sistemas.
Delegar correctamente.
Ordenar tus finanzas.
Recuperar tu vida.

Decidí ahora.

Quedan 8 horas ⏰

**PD:** Si necesitas pagar en cuotas, puedes hacerlo (3 cuotas de $32 USD). Pero solo hasta hoy. Mañana se cierra.
PD2: La oferta es por tiempo limitado, si luego te arrepientes vuelve al precio completo (conste que te aviso) 

Nos vemos del otro lado 👊

— Ángel`,
    boton: {
      texto: "⏰ ÚLTIMA OPORTUNIDAD",
      url: "https://angeltorres.com.ar/marketing-para-pymes-oferta/"
    }
  }
];

// ================= FUNCIONES =================
function enviarMensaje(userId, mensajeIndex) {
  return new Promise((resolve, reject) => {
    const mensaje = mensajes[mensajeIndex];
    const chatId = userId;
    
    const options = {};
    if (mensaje.boton) {
      options.reply_markup = {
        inline_keyboard: [[
          {
            text: mensaje.boton.texto,
            url: mensaje.boton.url
          }
        ]]
      };
    }
    
    // Enviar mensaje con opciones
    bot.sendMessage(chatId, mensaje.texto, options)
      .then(() => {
        console.log(`✅ Mensaje ${mensajeIndex + 1} enviado a ${userId}`);
        
        // Actualizar base de datos
        db.run(
          'UPDATE usuarios SET mensaje_actual = ?, ultimo_envio = datetime("now") WHERE user_id = ?',
          [mensajeIndex + 2, userId],
          (err) => {
            if (err) console.error('Error al actualizar BD:', err);
            
            // Si es el último mensaje, desactivar usuario
            if (mensajeIndex + 1 === mensajes.length) {
              db.run('UPDATE usuarios SET activo = 0 WHERE user_id = ?', [userId]);
            }
            
            resolve();
          }
        );
      })
      .catch(err => {
        if (err.response && err.response.statusCode === 403) {
          // Usuario bloqueó el bot, desactivar
          db.run('UPDATE usuarios SET activo = 0 WHERE user_id = ?', [userId]);
          console.log(`❌ Usuario ${userId} bloqueó el bot, desactivado`);
        } else {
          console.error(`Error enviando mensaje a ${userId}:`, err.message);
        }
        reject(err);
      });
  });
}

// ================= COMANDOS BOT =================
bot.onText(/\/start/, (msg) => {
  const userId = msg.from.id;
  const username = msg.from.username || '';
  const firstName = msg.from.first_name || '';
  
  console.log(`🆕 Nuevo usuario: ${userId} (${username})`);
  
  // Verificar si ya existe
  db.get('SELECT * FROM usuarios WHERE user_id = ?', [userId], (err, row) => {
    if (err) {
      console.error('Error BD:', err);
      return;
    }
    
    if (row) {
      // Usuario ya existe, reiniciar secuencia
      db.run(
        'UPDATE usuarios SET mensaje_actual = 1, activo = 1, ultimo_envio = datetime("now") WHERE user_id = ?',
        [userId],
        () => {
          enviarMensaje(userId, 0);
        }
      );
    } else {
      // Nuevo usuario
      db.run(
        'INSERT INTO usuarios (user_id, username, first_name, mensaje_actual, ultimo_envio, activo) VALUES (?, ?, ?, 1, datetime("now"), 1)',
        [userId, username, firstName],
        () => {
          enviarMensaje(userId, 0);
        }
      );
    }
  });
});

bot.onText(/\/cancelar/, (msg) => {
  const userId = msg.from.id;
  
  db.run('UPDATE usuarios SET activo = 0 WHERE user_id = ?', [userId], () => {
    bot.sendMessage(userId, '✅ Secuencia cancelada. No recibirás más mensajes automáticos.');
    console.log(`⏹️ Usuario ${userId} canceló secuencia`);
  });
});

bot.onText(/\/estado/, (msg) => {
  const userId = msg.from.id;
  
  db.get('SELECT * FROM usuarios WHERE user_id = ?', [userId], (err, row) => {
    if (row) {
      bot.sendMessage(userId, `📊 Tu estado:\nMensaje actual: ${row.mensaje_actual}/6\nActivo: ${row.activo ? 'Sí' : 'No'}\nÚltimo envío: ${row.ultimo_envio}`);
    }
  });
});

// ================= CRON JOBS =================
// Verificar cada hora si hay mensajes pendientes
cron.schedule('0 * * * *', () => {
  console.log('🕐 Verificando mensajes pendientes...');
  
  db.all(
    `SELECT * FROM usuarios 
     WHERE activo = 1 
     AND mensaje_actual <= ? 
     AND datetime(ultimo_envio, '+24 hours') <= datetime('now')`,
    [mensajes.length],
    (err, rows) => {
      if (err) {
        console.error('Error en cron:', err);
        return;
      }
      
      rows.forEach(row => {
        const mensajeIndex = row.mensaje_actual - 1;
        if (mensajeIndex < mensajes.length) {
          enviarMensaje(row.user_id, mensajeIndex);
        }
      });
    }
  );
});

// Latido cada 5 minutos para mantener servicio activo
cron.schedule('*/5 * * * *', () => {
  console.log('❤️ Latido - Servicio activo');
});

// ================= SERVER WEB =================
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Bot Diagnóstico PYMES</title>
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
        .status { background: #f0f9ff; padding: 20px; border-radius: 10px; margin: 20px 0; }
        .users { background: #f0fff0; padding: 20px; border-radius: 10px; }
      </style>
    </head>
    <body>
      <h1>🤖 Bot Diagnóstico PYMES</h1>
      <div class="status">
        <h2>✅ Estado: ACTIVO</h2>
        <p>Secuencia automática de 6 mensajes cada 24 horas</p>
        <p>Usuarios activos: <span id="activeUsers">0</span></p>
        <p>Última verificación: <span id="lastCheck">${new Date().toLocaleString()}</span></p>
      </div>
      <div class="users">
        <h3>📊 Estadísticas:</h3>
        <p>Bot: @diagnostico_pymes_bot</p>
        <p>Comando: /start</p>
        <p>Mensajes programados: 6</p>
        <p>Intervalo: 24 horas</p>
      </div>
      <script>
        fetch('/stats')
          .then(r => r.json())
          .then(data => {
            document.getElementById('activeUsers').textContent = data.activeUsers;
          });
      </script>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.get('/stats', (req, res) => {
  db.get('SELECT COUNT(*) as count FROM usuarios WHERE activo = 1', (err, row) => {
    if (err) {
      res.json({ activeUsers: 0, error: err.message });
    } else {
      res.json({ activeUsers: row.count });
    }
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor activo en puerto ${PORT}`);
  console.log(`🤖 Bot iniciado: @diagnostico_pymes_bot`);
  console.log(`❤️  Latidos activos cada 5 minutos`);
  console.log(`⏰ Cron jobs configurados`);
});

// ================= MANTENER ACTIVO =================
// Ping automático cada 5 minutos para evitar que Render duerma
setInterval(() => {
  const url = `http://localhost:${PORT}/health`;
  fetch(url).catch(() => {
    console.log('⚠️ Ping interno falló, pero servicio sigue activo');
  });
}, 5 * 60 * 1000);