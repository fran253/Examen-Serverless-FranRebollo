#Ejercicio 1

Crea proyecto "inventario de oficina":

curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos" \
-H 'Content-Type: application/json' \
-d '{"nombre":"Inventario de oficina","horasEstimadas":100,"departamento":"Administracion"}'

Lista proyectos:
curl -i "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos"


#Ejercicio 2

Crea una incidencia de prioridad 1:

curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos/1796299629330/incidencias" \
-H 'Content-Type: application/json' \
-d '{"descripcion":"Error en el modulo de inventario","prioridad":1,"ubicacion":"Pantalla de inventario"}'

Lista incidencias de proyecto id 1796299629330:
curl -i "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos/1796299629330/incidencias"

Cambia prioridad a 3:
curl -i -X PATCH "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/incidencias/1796299764199" \
-H 'Content-Type: application/json' \
-d '{"prioridad":3}'

curl -i "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos/1796299629330/incidencias"


#Ejercicio 3

Crear y listar medidas correctivas:
curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/medidas-correctivas" \
-H 'Content-Type: application/json' \
-d '{"nombre":"Revisar el módulo","categoria":"preventiva"}'

curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/medidas-correctivas" \
-H 'Content-Type: application/json' \
-d '{"nombre":"Corregir el calculo del inventario","categoria":"correccion"}'

Lista medidas-correctivas:
curl -i "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos/1796299629330/medidas-correctivas"

#Ejercicio 4

curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos/1796299629330/incidencias" \
-H 'Content-Type: application/json' \
-d '{"descripcion":"Datos de un módulo incompletos","prioridad":2,"ubicacion":"Ficha de Equipo"}'


curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/incidencias/1796301733858/medidas" \
-H 'Content-Type: application/json' \
-d '{"medidaId":1796301875667,"observacion":"Comprobar el resultado (Pantalla de inventario)"}'

Lista las medidas de la primera incidencia:
curl -i "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/incidencias/1796301733858/medidas"

Lista las medidas de la segunda incidencia:
curl -i "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/incidencias/1796301295566/medidas"


#Ejercicio 5

Crea un registro por encima del minimo:
curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos" \
-H 'Content-Type: application/json' \
-d '{"nombre":"Renovacion del portal","horasEstimadas":150,"departamento":"Comunicacion"}'

Crea un registro por debajo del minimo:
curl -fsS -X POST "https://6l5qgvkpb4.execute-api.us-east-1.amazonaws.com/proyectos" \
-H 'Content-Type: application/json' \
-d '{"nombre":"Guia de soporte","horasEstimadas":60,"departamento":"Soporte"}'