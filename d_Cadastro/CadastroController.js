const express = require("express");
const router = express.Router();
const Cadastro = require("./Cadastro");


// Rota para cadastro na area de admin
router.get("/admin/cadastros/new", (req, res) => {
    res.render("admin/cadastros/new");
});
router.get("/admin/cadastros/index", (req, res) => {
    res.render("admin/cadastros/index");
});
router.get("/admin/cadastros/editar", (req, res) => {
    res.render("admin/cadastros/editar");
});



//rotas para usuarios comuns
router.get("/views/cadastro", (req, res) => {
    res.render("views/cadastros");
});






router.post("/cadastros/save", (req, res) => {
    const nome = req.body.nome;
    const email = req.body.email;
    const senha = req.body.senha;

    console.log("Cadastro recebido:", nome, email);

    if (nome != undefined && nome.trim() !== "", 
    email != undefined && email.trim() !== "", 
    senha != undefined && senha.trim() !== "") {
        Cadastro.create({
            nome: nome,
            email: email,
            senha: senha,
        }).then(cadastro => {
            console.log("Categoria salva:", cadastro);
            res.redirect("/admin/cadastros");
        }).catch(err => {
            console.error("Erro ao salvar categoria:", err);
            res.redirect("/admin/cadastros/novo");
        });
    } else {
        res.redirect("/admin/cadastros/novo");
    }
});



router.get("/admin/cadastros", (req, res) => {
    Cadastro.findAll().then(cadastros => {
        console.log("Categorias encontradas:", cadastros);
        res.render("admin/cadastros/index", { cadastros });
    }).catch(err => {
        console.error("Erro ao buscar categorias:", err);
        res.redirect("/");
    });
});



router.post("/cadastros/delete", (req, res) => {
    const id = req.body.id;

    if (id != undefined && !isNaN(id)) {
        Cadastro.destroy({
            where: { id: id }
        }).then(() => {
            console.log("Categoria deletada, ID:", id);
            res.redirect("/admin/cadastros");
        }).catch(err => {
            console.error("Erro ao deletar categoria:", err);
            res.redirect("/admin/cadastros");
        });
    } else {
        res.redirect("/admin/cadastros");
    }
});






router.get("/cadastros", (req, res) => {
    Cadastro.findAll().then(cadastros => {
        console.log("Categorias encontradas:", cadastros);
        res.render("cadastros", { cadastros });
    }).catch(err => {
        console.error("Erro ao buscar categorias:", err);
        res.redirect("/");
    });
});



router.post("/cadastros/save", (req, res) => {
    const nome = req.body.nome;
    const email = req.body.email;
    const senha = req.body.senha;

    console.log("Cadastro recebido:", nome, email);

    if (nome != undefined && nome.trim() !== "", 
    email != undefined && email.trim() !== "", 
    senha != undefined && senha.trim() !== "") {
        Cadastro.create({
            nome: nome,
            email: email,
            senha: senha,
        }).then(cadastro => {
            console.log("Categoria salva:", cadastro);
            res.redirect("/cadastros");
        }).catch(err => {
            console.error("Erro ao salvar categoria:", err);
            res.redirect("/");
        });
    } else {
        res.redirect("/");
    }
});


module.exports = router;
