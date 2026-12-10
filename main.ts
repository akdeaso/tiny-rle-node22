f=require('fs');i='/input/';[n]=f.readdirSync(i);f.writeFileSync('/output/'+n,(''+f.readFileSync(i+n)).replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
