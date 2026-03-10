//inizio creando la variabile con la temperatura che inserirà l'utente
let temp = prompt('Quanti gradi ci sono?');

//risolvo con if/else if 

// if (temp>=1 && temp<20) {
//     console.log('non ci sono più le mezze stagioni');
// } else if (temp>=20 && temp<30) {
//     console.log('mi dia una peroni sudata');
// } else if (temp>=30) {
//     console.log('lu mare, lu sole, lu ientu');
// }else if (temp>=-10 && temp<=0) {
//     console.log(`non è tanto il freddo quanto l’umidità`);
// } else if (temp<-10) {
//     console.log('copriti…ancora ti raffreddi');
// }
// {


// }
    
//adesso con switch 

switch (true) {
    case temp>=1 && temp<20:
        console.log('non ci sono più le mezze stagioni');
        break;
    case temp>=20 && temp<30 :
        console.log('mi dia una peroni sudata');
        break;
    case temp>=30 :
        console.log('lu mare, lu sole, lu ientu');
        break;
    case temp>=-10 && temp<=0:
        console.log(`non è tanto il freddo quanto l’umidità`);
        break;
    case temp<-10 :
        console.log('copriti…ancora ti raffreddi');
        break;
}


        
    
 