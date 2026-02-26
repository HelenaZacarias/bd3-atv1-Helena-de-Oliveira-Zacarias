//  Inserir dados na collection

// Seleciona o banco de dados
use('BD3-NoSQL-AtlasMongoDB');

// Inserirndo um documento de dados na collection bd3-nosql-atv1
db['bd3-nosql-atv1'].insertMany(
    [
        {
            "cod_aluno": 1,
            "cod_turma": 101,
            "nome": "Enzo Ferreira",
            "cpf": "12345678901",
            "rg": "123456789",
            "telefone_aluno": "11988887777",
            "telefone_responsavel": "11977776666",
            "email": "enzo.ferreira@email.com",
            "data_nascimento": "2005-05-15T00:00:00Z"
        },
        {
            "cod_aluno": 2,
            "cod_turma": 101,
            "nome": "Valentina Souza",
            "cpf": "23456789012",
            "rg": "234567890",
            "telefone_aluno": "11911112222",
            "telefone_responsavel": "11922223333",
            "email": "valentina.souza@email.com",
            "data_nascimento": "2006-02-10T00:00:00Z"
        },
        {
            "cod_aluno": 3,
            "cod_turma": 102,
            "nome": "Miguel Arcanjo",
            "cpf": "34567890123",
            "rg": "345678901",
            "telefone_aluno": "11933334444",
            "telefone_responsavel": "11944445555",
            "email": "miguel.arcanjo@email.com",
            "data_nascimento": "2005-11-20T00:00:00Z"
        },
        {
            "cod_aluno": 4,
            "cod_turma": 102,
            "nome": "Sophia Oliveira",
            "cpf": "45678901234",
            "rg": "456789012",
            "telefone_aluno": "11955556666",
            "telefone_responsavel": "11966667777",
            "email": "sophia.oli@email.com",
            "data_nascimento": "2006-08-30T00:00:00Z"
        },
        {
            "cod_aluno": 5,
            "cod_turma": 103,
            "nome": "Arthur Silva",
            "cpf": "56789012345",
            "rg": "567890123",
            "telefone_aluno": "11977778888",
            "telefone_responsavel": "11988889999",
            "email": "arthur.silva@email.com",
            "data_nascimento": "2005-01-05T00:00:00Z"
        },
        {
            "cod_aluno": 6,
            "cod_turma": 103,
            "nome": "Heloísa Santos",
            "cpf": "67890123456",
            "rg": "678901234",
            "telefone_aluno": "11999990000",
            "telefone_responsavel": "11900001111",
            "email": "helo.santos@email.com",
            "data_nascimento": "2006-12-12T00:00:00Z"
        },
        {
            "cod_aluno": 7,
            "cod_turma": 101,
            "nome": "Gabriel Mendes",
            "cpf": "78901234567",
            "rg": "789012345",
            "telefone_aluno": "11912345678",
            "telefone_responsavel": "11987654321",
            "email": "gabriel.m@email.com",
            "data_nascimento": "2005-04-22T00:00:00Z"
        },
        {
            "cod_aluno": 8,
            "cod_turma": 104,
            "nome": "Alice Lima",
            "cpf": "89012345678",
            "rg": "890123456",
            "telefone_aluno": "11923456789",
            "telefone_responsavel": "11998765432",
            "email": "alice.lima@email.com",
            "data_nascimento": "2006-07-14T00:00:00Z"
        },
        {
            "cod_aluno": 9,
            "cod_turma": 104,
            "nome": "Bernardo Rocha",
            "cpf": "90123456789",
            "rg": "901234567",
            "telefone_aluno": "11934567890",
            "telefone_responsavel": "11909876543",
            "email": "ber.rocha@email.com",
            "data_nascimento": "2005-09-09T00:00:00Z"
        },
        {
            "cod_aluno": 10,
            "cod_turma": 102,
            "nome": "Laura Barbosa",
            "cpf": "01234567890",
            "rg": "012345678",
            "telefone_aluno": "11945678901",
            "telefone_responsavel": "11919876543",
            "email": "laura.b@email.com",
            "data_nascimento": "2006-10-01T00:00:00Z"
        }
    ]

);      