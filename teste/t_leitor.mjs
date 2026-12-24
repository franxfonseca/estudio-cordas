import fs from 'node:fs';import * as at from '@coderline/alphatab';
const tex='\\title "T" \\artist "A" \\tempo 120 \\track "Guitarra" \\staff {tabs} \\tuning (E4 B3 G3 D3 A2 E2) 0.6.4 (2.5 2.4).4 3.1.2 | 5.6.1 | 5.6.1 \\track "Baixo" \\staff {tabs} \\tuning (G2 D2 A1 E1) \\ro 3.4.4 0.3.4 2.2.4 5.1.4 | \\rc 2 1.4.1 | \\tempo 60 7.1.4 r.4 3.4.2';
const imp=new at.importer.AlphaTexImporter();imp.initFromString(tex,new at.Settings());
fs.writeFileSync('teste/t.gp',new at.exporter.Gp7Exporter().export(imp.readScore(),new at.Settings()));
