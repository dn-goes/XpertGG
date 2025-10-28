const express = require("express");
const Usuario = require("./Usuario");
const Cadastro = require("../d_Cadastro/Cadas");
const router = express.Router();


router.get("/admin/usuarios", (req, res) => {
    Cadastro.findAll().then(usuarios => {
        console.log("Categorias encontradas:", usuarios);
        res.render("admin/usuarios/index", { usuarios });
    }).catch(err => {
        console.error("Erro ao buscar categorias:", err);
        res.redirect("/");
    });
});


router.get("/admin/usuarios/editar:id", (req, res) => {
    var id = req.params.id;

    Cadastro.findByPk(id).then(cadastro => {
        if(cadastro != undefined){
            res.render("admin/usuarios/editar",{cadastro: cadastro});
        }else{
            res.redirect("/admin/usuarios");
        }
    }).catch(erro => {
        res.redirect("/admin/usuarios");
    })
})


router.post("/usuarios/update", (req, res) => {
    var id = req.body.id

    var nome = req.body.nome;
    var email = req.body.email;
    var senha = req.body.senha;
    var icon = req.body.icon;

    Cadastro.update({
        nome: nome,
        email: email,
        senha: senha,
        icon: icon,
    },{
        where: {
            id: id
        }
    }).then(() => {
        res.redirect("/admin/usuarios");
    })
})
