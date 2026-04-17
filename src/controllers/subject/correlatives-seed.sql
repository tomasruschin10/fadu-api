-- ============================================================
-- CORRELATIVAS: Ing. Informática (career 98), Ing. Industrial (career 100), Ing. Electrónica (career 96)
-- Scraped from official FIUBA PDFs (Plan 2023)
-- ============================================================

-- ---- Ing. Informática (career_id = 98) ----

-- 3er cuatrimestre: Análisis Matemático II (1392) ← CBC
-- 3er cuatrimestre: Fundamentos de Programación (1393) ← CBC
-- 3er cuatrimestre: Introducción al Desarrollo de Software (1394) ← CBC

-- 4to cuatrimestre
-- Álgebra Lineal (1395) ← CBC
-- Organización del Computador (1396) ← Intro Desarrollo Software (1394), Fundamentos de Programación (1393)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1396, 1394);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1396, 1393);
-- Algoritmos y Estructuras de Datos (1397) ← Fundamentos de Programación (1393)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1397, 1393);

-- 5to cuatrimestre
-- Probabilidad y Estadística (1398) ← Análisis Matemático II (1392), Álgebra Lineal (1395)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1398, 1392);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1398, 1395);
-- Teoría de Algoritmos (1399) ← Algoritmos y Estructuras de Datos (1397), Intro Desarrollo Software (1394)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1399, 1397);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1399, 1394);
-- Sistemas Operativos (1400) ← Organización del Computador (1396)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1400, 1396);
-- Paradigmas de Programación (1401) ← Algoritmos y Estructuras de Datos (1397), Intro Desarrollo Software (1394)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1401, 1397);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1401, 1394);

-- 6to cuatrimestre
-- Base de Datos (1402) ← Organización del Computador (1396), Paradigmas de Programación (1401)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1402, 1396);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1402, 1401);
-- Modelación Numérica (1403) ← Análisis Matemático II (1392), Álgebra Lineal (1395), Algoritmos y Estructuras de Datos (1397)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1403, 1392);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1403, 1395);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1403, 1397);
-- Taller de Programación (1404) ← Organización del Computador (1396), Paradigmas de Programación (1401)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1404, 1396);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1404, 1401);
-- Ingeniería de Software I (1405) ← Paradigmas de Programación (1401)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1405, 1401);

-- 7mo cuatrimestre
-- Ciencia de Datos (1406) ← Probabilidad y Estadística (1398), Base de Datos (1402), Modelación Numérica (1403), Teoría de Algoritmos (1399)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1406, 1398);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1406, 1402);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1406, 1403);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1406, 1399);
-- Gestión del Desarrollo de Sistemas Informáticos (1407) ← Ingeniería de Software I (1405)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1407, 1405);
-- Programación Concurrente (1408) ← Sistemas Operativos (1400), Taller de Programación (1404)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1408, 1400);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1408, 1404);
-- Redes (1409) ← Sistemas Operativos (1400)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1409, 1400);

-- 8vo cuatrimestre
-- Física para Informática (1410) ← 120 Créditos (no subject parent)
-- Empresas de Base Tecnológica I (1411) ← 120 Créditos (no subject parent)
-- Ingeniería de Software II (1412) ← Base de Datos (1402), Ingeniería de Software I (1405), Taller de Programación (1404)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1412, 1402);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1412, 1405);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1412, 1404);
-- Sistemas Distribuidos I (1413) ← Programación Concurrente (1408), Redes (1409)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1413, 1408);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1413, 1409);

-- 9no cuatrimestre
-- Taller de Seguridad Informática (1414) ← Redes (1409)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1414, 1409);
-- Tesis (4848) ← 140 Créditos
-- Trabajo Profesional (4849) ← 140 Créditos

-- 10mo cuatrimestre
-- Empresas de Base Tecnológica II (1415) ← Empresas de Base Tecnológica I (1411)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1415, 1411);

-- ELECTIVAS Informática
-- Lenguajes y Compiladores I (1416) ← Organización del Computador (1396), Paradigmas de Programación (1401), Teoría de Algoritmos (1399)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1416, 1396);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1416, 1401);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1416, 1399);
-- Fundamentos Matemáticos de la Criptografía (1417) ← Álgebra Lineal (1395)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1417, 1395);
-- Criptografía I (1418) ← Álgebra Lineal (1395), Teoría de Algoritmos (1399)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1418, 1395);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1418, 1399);
-- Criptografía II (1419) ← Fund. Matemáticos de la Criptografía (1417), Criptografía I (1418)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1419, 1417);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1419, 1418);
-- Sistemas Distribuidos II (1420) ← Sistemas Distribuidos I (1413)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1420, 1413);
-- Técnicas de Ingeniería Inversa (1421) ← Criptografía I (1418), Taller de Seguridad Informática (1414)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1421, 1418);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1421, 1414);
-- Criptoanálisis (1422) ← Criptografía I (1418), Taller de Seguridad Informática (1414)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1422, 1418);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1422, 1414);
-- Ingeniería de Datos (1423) ← Ciencia de Datos (1406), Ingeniería de Software II (1412)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1423, 1406);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1423, 1412);
-- Optimización Convexa (1424) ← Ciencia de Datos (1406)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1424, 1406);
-- Aprendizaje Automático (1425) ← Ciencia de Datos (1406)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1425, 1406);
-- Aprendizaje Profundo (1426) ← Aprendizaje Automático (1425)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1426, 1425);
-- Aprendizaje por Refuerzo (1427) ← Aprendizaje Automático (1425)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1427, 1425);
-- Simulación (1428) ← Probabilidad y Estadística (1398), Modelación Numérica (1403)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1428, 1398);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1428, 1403);
-- Sistemas Complejos (1429) ← Probabilidad y Estadística (1398), Modelación Numérica (1403)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1429, 1398);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1429, 1403);
-- Teoría Algorítmica de Juegos (1430) ← Probabilidad y Estadística (1398), Teoría de Algoritmos (1399)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1430, 1398);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1430, 1399);
-- Redes Complejas (1431) ← Sistemas Complejos (1429), Teoría Algorítmica de Juegos (1430)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1431, 1429);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1431, 1430);
-- Teoría de Computabilidad (1432) ← Lenguajes y Compiladores I (1416), Teoría de Algoritmos (1399)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1432, 1416);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1432, 1399);
-- Teoría de la Información (1433) ← Probabilidad y Estadística (1398), Teoría de Algoritmos (1399)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1433, 1398);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1433, 1399);
-- Computación Cuántica (1434) ← Probabilidad y Estadística (1398)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1434, 1398);
-- Lenguajes y Compiladores II (1435) ← Lenguajes y Compiladores I (1416), Sistemas Operativos (1400)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1435, 1416);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1435, 1400);
-- Análisis Matemático III (1436) ← Análisis Matemático II (1392), Álgebra Lineal (1395)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1436, 1392);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1436, 1395);
-- Arquitectura de Software (1437) ← Ingeniería de Software I (1405)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1437, 1405);


-- ---- Ing. Industrial (career_id = 100) ----

-- 3er cuatrimestre: Análisis Matemático II (1501), Física de los Sist. de Partículas (1502), Principios de Ing. Industrial (1503) ← CBC

-- 4to cuatrimestre
-- Álgebra Lineal (1504) ← CBC
-- Química Básica (1505) ← CBC
-- Estática y Resistencia de Materiales (1506) ← Análisis Matemático II (1501), Física de los Sist. de Partículas (1502)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1506, 1501);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1506, 1502);
-- Organización y Dirección Empresaria (1507) ← Principios de Ing. Industrial (1503)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1507, 1503);

-- 5to cuatrimestre
-- Probabilidad (1508) ← Análisis Matemático II (1501)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1508, 1501);
-- Economía (1509) ← Análisis Matemático II (1501), Principios de Ing. Industrial (1503)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1509, 1501);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1509, 1503);
-- Materiales y Aplicaciones I (1510) ← Química Básica (1505), Estática y Resistencia de Materiales (1506), Principios de Ing. Industrial (1503)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1510, 1505);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1510, 1506);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1510, 1503);
-- Transformación de la Energía (1511) ← Análisis Matemático II (1501), Física de los Sist. de Partículas (1502), Química Básica (1505)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1511, 1501);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1511, 1502);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1511, 1505);

-- 6to cuatrimestre
-- Electricidad y Magnetismo (1512) ← Análisis Matemático II (1501), Física de los Sist. de Partículas (1502)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1512, 1501);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1512, 1502);
-- Desarrollo Económico (1513) ← Economía (1509)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1513, 1509);
-- Estadística Aplicada (1514) ← Probabilidad (1508)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1514, 1508);
-- Gestión Integral de la Cadena de Valor (1515) ← Organización y Dirección Empresaria (1507)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1515, 1507);

-- 7mo cuatrimestre
-- Electrotecnia, Máquinas e Instalaciones Eléctricas (1516) ← Electricidad y Magnetismo (1512)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1516, 1512);
-- Investigación Operativa (1517) ← Álgebra Lineal (1504), Probabilidad (1508)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1517, 1504);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1517, 1508);
-- Sistemas Contables y Gestión de Costos (1518) ← Economía (1509), Gestión Integral de la Cadena de Valor (1515)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1518, 1509);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1518, 1515);
-- Industrias Digitales (1519) ← Estadística Aplicada (1514)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1519, 1514);
-- Ingeniería Ambiental, Sustentabilidad y Cuidado del Planeta (1520) ← 100 Créditos (no subject parent)

-- 8vo cuatrimestre
-- Ingeniería Económica (1521) ← Desarrollo Económico (1513), Sistemas Contables y Gestión de Costos (1518)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1521, 1513);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1521, 1518);
-- Equipos y Sistemas para Automatización Industrial (1522) ← Electrotecnia (1516), Materiales y Aplicaciones I (1510)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1522, 1516);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1522, 1510);
-- Industrias Químicas (1523) ← Materiales y Aplicaciones I (1510), Transformación de la Energía (1511)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1523, 1510);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1523, 1511);
-- Transformación de Materiales (1524) ← Materiales y Aplicaciones I (1510)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1524, 1510);
-- Higiene y Seguridad (1525) ← 100 Créditos (no subject parent)

-- 9no cuatrimestre
-- Industrias Extractivas (1526) ← Materiales y Aplicaciones I (1510), Transformación de la Energía (1511)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1526, 1510);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1526, 1511);
-- Proyecto Industrial (1527) ← Electrotecnia (1516), Materiales y Aplicaciones I (1510), Transformación de la Energía (1511), Higiene y Seguridad (1525), Ingeniería Ambiental (1520)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1527, 1516);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1527, 1510);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1527, 1511);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1527, 1525);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1527, 1520);

-- 10mo cuatrimestre
-- Legislación y Ejercicio Profesional (1528) ← 100 Créditos (no subject parent)
-- Trabajo Profesional (4850) / Tesis (4851) ← 140 Créditos


-- ---- Ing. Electrónica (career_id = 96) ----

-- 3er cuatrimestre: Análisis Matemático II (1205), Física de los Sist. de Partículas (1206), Intro Ing. Electrónica (1207), Algoritmos y Programación (1208) ← CBC

-- 4to cuatrimestre
-- Álgebra Lineal (1209) ← CBC
-- Electricidad, Magnetismo y Calor (1210) ← Análisis Matemático II (1205), Física de los Sist. de Partículas (1206)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1210, 1205);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1210, 1206);
-- Introducción a los Dispositivos Electrónicos (1211) ← Introducción a la Ingeniería Electrónica (1207)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1211, 1207);
-- Sistemas Digitales (1212) ← Introducción a la Ingeniería Electrónica (1207)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1212, 1207);

-- 5to cuatrimestre
-- Probabilidad y Estadística (1213) ← Análisis Matemático II (1205), Álgebra Lineal (1209)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1213, 1205);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1213, 1209);
-- Señales y Sistemas (1214) ← Análisis Matemático II (1205), Álgebra Lineal (1209)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1214, 1205);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1214, 1209);
-- Análisis de Circuitos (1215) ← Introducción a la Ingeniería Electrónica (1207), Electricidad Magnetismo y Calor (1210)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1215, 1207);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1215, 1210);
-- Redes de Comunicaciones (1216) ← CBC

-- 6to cuatrimestre
-- Planificación de Proyectos (1217) ← Introducción a la Ingeniería Electrónica (1207)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1217, 1207);
-- Circuitos Microelectrónicos (1218) ← Intro Dispositivos Electrónicos (1211), Análisis de Circuitos (1215)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1218, 1211);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1218, 1215);
-- Procesos Estocásticos (1219) ← Probabilidad y Estadística (1213), Señales y Sistemas (1214)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1219, 1213);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1219, 1214);
-- Control Automático (1220) ← Electricidad Magnetismo y Calor (1210), Señales y Sistemas (1214)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1220, 1210);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1220, 1214);
-- Taller de Sistemas Embebidos (1221) ← Algoritmos y Programación (1208), Intro Dispositivos Electrónicos (1211), Sistemas Digitales (1212)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1221, 1208);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1221, 1211);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1221, 1212);

-- 7mo cuatrimestre
-- Química y Electroquímica (1222) ← Electricidad Magnetismo y Calor (1210)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1222, 1210);
-- Electromagnetismo Aplicado (1223) ← Análisis de Circuitos (1215)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1223, 1215);
-- Taller de Automatización y Control (1224) ← Algoritmos y Programación (1208), Control Automático (1220), Sistemas Digitales (1212)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1224, 1208);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1224, 1220);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1224, 1212);
-- Taller de Procesamiento de Señales (1225) ← Procesos Estocásticos (1219)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1225, 1219);

-- 8vo cuatrimestre
-- Dispositivos Semiconductores (1226) ← Intro Dispositivos Electrónicos (1211), Análisis de Circuitos (1215)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1226, 1211);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1226, 1215);
-- Taller de Comunicaciones Digitales (1227) ← Señales y Sistemas (1214), Redes de Comunicaciones (1216)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1227, 1214);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1227, 1216);
-- Taller de Diseño de Circuitos Electrónicos (1228) ← Circuitos Microelectrónicos (1218), Electromagnetismo Aplicado (1223)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1228, 1218);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1228, 1223);
-- Higiene y Seguridad (1229) ← 100 créditos

-- 9no cuatrimestre
-- Legislación y Ejercicio Profesional (1230) ← 100 créditos
-- Gestión de Proyectos Electrónicos (1231) ← Planificación de Proyectos (1217)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1231, 1217);
-- Impacto Social, Ambiental y Desarrollo Sustentable (1232) ← 100 créditos

-- ELECTIVAS Electrónica
-- Comunicaciones Inalámbricas (1233) ← Electromagnetismo Aplicado (1223), Taller de Comunicaciones Digitales (1227)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1233, 1223);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1233, 1227);
-- Instrumentos Electrónicos y Metrología (1234) ← Taller de Diseño de Circuitos Electrónicos (1228)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1234, 1228);
-- Electrónica de Alta Frecuencia (1235) ← Taller de Diseño de Circuitos Electrónicos (1228)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1235, 1228);
-- Internet de las Cosas (1236) ← Taller de Comunicaciones Digitales (1227)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1236, 1227);
-- Infraestructura de Redes (1237) ← Taller de Comunicaciones Digitales (1227)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1237, 1227);
-- Propagación y Sistemas Irradiantes (1238) ← Electromagnetismo Aplicado (1223)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1238, 1223);
-- Compatibilidad Electromagnética (1239) ← Taller de Diseño de Circuitos Electrónicos (1228)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1239, 1228);
-- Laboratorio de Comunicaciones (1240) ← Taller de Comunicaciones Digitales (1227)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1240, 1227);
-- Redes Neuronales y Aprendizaje Profundo (1241) ← Taller de Procesamiento de Señales (1225)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1241, 1225);
-- Aprendizaje por Refuerzo (1242) ← Taller de Procesamiento de Señales (1225)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1242, 1225);
-- Visión por Computadora (1243) ← Taller de Procesamiento de Señales (1225)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1243, 1225);
-- Procesamiento del Habla (1244) ← Taller de Procesamiento de Señales (1225)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1244, 1225);
-- Optimización Convexa (1245) ← Procesos Estocásticos (1219)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1245, 1219);
-- Procesamiento Estadístico de Señales (1246) ← Procesos Estocásticos (1219)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1246, 1219);
-- Taller de Sistemas Digitales (1247) ← Sistemas Digitales (1212), Señales y Sistemas (1214)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1247, 1212);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1247, 1214);
-- Diseño y Verificación Digital (1248) ← Taller de Sistemas Embebidos (1221)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1248, 1221);
-- Sistemas Operativos (1249) ← Taller de Sistemas Embebidos (1221)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1249, 1221);
-- Algoritmos y Estructuras de Datos (1250) ← Algoritmos y Programación (1208)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1250, 1208);
-- Sistemas Operativos Embebidos (1251) ← Taller de Sistemas Embebidos (1221)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1251, 1221);
-- Instrumentación y Control de Procesos Industriales (1252) ← Taller de Automatización y Control (1224)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1252, 1224);
-- Control Automático Avanzado (1253) ← Taller de Automatización y Control (1224)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1253, 1224);
-- Control Automático Multivariable (1254) ← Taller de Automatización y Control (1224)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1254, 1224);
-- Identificación y Control Adaptativo (1255) ← Taller de Automatización y Control (1224)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1255, 1224);
-- Electrónica de Potencia (1256) ← Circuitos Microelectrónicos (1218)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1256, 1218);
-- Accionamientos Variables (1257) ← Circuitos Microelectrónicos (1218), Control Automático (1220)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1257, 1218);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1257, 1220);
-- Robótica Móvil (1258) ← Procesos Estocásticos (1219), Algoritmos y Programación (1208)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1258, 1219);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1258, 1208);
-- Robótica Industrial (1259) ← Taller de Automatización y Control (1224)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1259, 1224);
-- Microelectrónica (1260) ← Circuitos Microelectrónicos (1218), Dispositivos Semiconductores (1226)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1260, 1218);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1260, 1226);
-- Laboratorio de Microelectrónica (1261) ← Microelectrónica (1260)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1261, 1260);
-- Comunicación y Computación Cuántica (1262) ← Taller de Sistemas Embebidos (1221)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1262, 1221);
-- Dispositivos Optoelectrónicos Avanzados (1263) ← Dispositivos Semiconductores (1226)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1263, 1226);
-- Optoelectrónica (1264) ← Dispositivos Semiconductores (1226)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1264, 1226);
-- Introducción a la Ingeniería (1265) ← Señales y Sistemas (1214)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1265, 1214);
-- Acústica (1266) ← Señales y Sistemas (1214)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1266, 1214);
-- Acústica de Recintos (1267) ← Señales y Sistemas (1214)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1267, 1214);
-- Electroacústica (1268) ← Circuitos Microelectrónicos (1218)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1268, 1218);
-- Audio Profesional (1269) ← Taller de Diseño de Circuitos Electrónicos (1228)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1269, 1228);
-- Ciberseguridad de Redes e Infraestructuras Críticas (1270) ← Algoritmos y Programación (1208), Taller de Comunicaciones Digitales (1227)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1270, 1208);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1270, 1227);
-- Sistemas Gráficos (1271) ← Algoritmos y Programación (1208)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1271, 1208);
-- Introducción a la industria Aeroespacial (1272) ← 120 créditos
-- Tecnología de Materiales para Industria Aeroespacial B (1273) ← Electricidad Magnetismo y Calor (1210), Química y Electroquímica (1222)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1273, 1210);
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1273, 1222);
-- Comunicaciones Aeroespaciales B (1274) ← Taller de Comunicaciones Digitales (1227)
INSERT INTO subject_parents (subject_id, subject_parent_id) VALUES (1274, 1227);
