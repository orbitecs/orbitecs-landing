# Entrega digital segura

## 1. Supabase

1. Crea un proyecto en Supabase.
2. Abre **SQL Editor** y ejecuta
   `supabase/migrations/202607300001_secure_digital_delivery.sql`.
3. En **Settings → API Keys**, copia la URL del proyecto y una clave secreta
   de servidor. La variable conserva el nombre `SUPABASE_SERVICE_ROLE_KEY`
   por compatibilidad, pero también puede contener la nueva clave `sb_secret_*`.
4. No expongas esa clave en componentes cliente, repositorios públicos ni
   variables con prefijo `NEXT_PUBLIC_`.

La migración crea el bucket privado `digital-products`. En **Storage**, abre
ese bucket, crea la carpeta `toolkits` y sube los ZIP con estos nombres:

```text
toolkits/toolkit-ley-21719.zip
toolkits/toolkit-emisoras-cmf.zip
toolkits/toolkit-operadoras-cmf.zip
toolkits/toolkit-ran-20-10.zip
toolkits/toolkit-ran-20-9.zip
toolkits/toolkit-ran-20-8.zip
toolkits/toolkit-ran-20-7.zip
```

No marques el bucket como público. La tabla `order_deliveries` separa los
accesos temporales de la orden. Esto
permite vencer, revocar o renovar enlaces sin modificar el pago ni revelar la
URL privada del archivo.

## 2. Resend

1. Crea una cuenta en Resend y agrega `orbitecs.com` en **Domains**.
2. Publica los registros DNS que muestra Resend y espera la verificación.
3. Crea una API key con permiso de envío.
4. Configura `RESEND_FROM_EMAIL` con una dirección del dominio verificado, por
   ejemplo `Orbitecs <compras@orbitecs.com>`.

Para probar sin enviar al comprador, configura temporalmente
`RESEND_TEST_RECIPIENT=tu-correo@dominio.cl`. Para probar todo salvo la llamada
a Resend, usa `DELIVERY_DRY_RUN=true`; ese modo registra `dry_run`, nunca
`sent`.

## 3. Variables de entorno

Copia las variables documentadas en `.env.example` a `.env.local`. Genera
`DOWNLOAD_TOKEN_SECRET` con al menos 32 caracteres aleatorios. En producción,
`NEXT_PUBLIC_SITE_URL` debe ser la URL HTTPS pública y no debe terminar en `/`.

`SUPABASE_STORAGE_BUCKET` puede omitirse si utilizas el nombre predeterminado
`digital-products`. La aplicación nunca devuelve la ubicación del archivo
mediante JSON: `/api/download` valida firma, vencimiento, entrega y orden, y
recién entonces genera una URL de Supabase válida durante 60 segundos.

## 4. Mercado Pago

1. En **Tus integraciones → Webhooks**, registra:
   `https://TU_DOMINIO/api/mercadopago/webhook`.
2. Selecciona eventos de pagos y copia la clave secreta en
   `MERCADOPAGO_WEBHOOK_SECRET`.
3. Mantén separadas las URLs y credenciales de prueba y producción.
4. Mercado Pago puede repetir una notificación. `payment_id`, el claim atómico
   de PostgreSQL y la clave idempotente de Resend evitan duplicar la entrega.

## 5. Compra de prueba

1. Usa credenciales de prueba de Mercado Pago y
   `MERCADOPAGO_USE_SANDBOX=true`.
2. Configura `RESEND_TEST_RECIPIENT` o `DELIVERY_DRY_RUN=true`.
3. Ejecuta `npm run dev`, agrega uno o varios toolkits y completa Checkout Pro
   con usuarios y tarjetas de prueba de Mercado Pago.
4. Comprueba en Supabase que se crearon una orden y una entrega por producto.
5. Verifica la descarga inmediata en `/tienda/resultado` y el correo.
6. Antes de producción, elimina el destinatario de prueba, desactiva dry-run y
   cambia a credenciales productivas.

## Renovación

Si el comprador necesita enlaces nuevos, valida su solicitud y ejecuta en SQL
Editor:

```sql
select public.renew_order_deliveries('PAYMENT_ID', 72);
```

La función rota los nonces, invalida los tokens anteriores y deja el correo
pendiente. Reenvía la notificación desde el panel de Mercado Pago para generar
el nuevo correo. La nueva entrega usa otra clave idempotente de Resend.

## Verificación local

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```
