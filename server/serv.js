const httpserver = require('http');

letuserdata =[
    {
        Name:'john Doe',
        Age:30,
        Email:'munnasah98234@gmail.com'
    },

    {
        Name:'shiv Doe',
        Age:24,
        Email:'sah98234@gmail.com'
    },

    {
        Name:'ram Doe',
        Age:27,
        Email:'munna98234@gmail.com'
    }
];



httpserver.createserver((req, res) =>{
    res.writeHead(200,{'content-type':'application/json'});
    letuserdataJSON =JSON.stringify(userData);
    res.write(userdataJSON);
    res.end();
}).listen(8080);