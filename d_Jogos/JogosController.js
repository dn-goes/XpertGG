const express = require("express");
const router = express.Router();
const Jogo = require("./Jogos");



// Rota para formulário de nova categoria
router.get("/admin/jogos/novo", (req, res) => {
    res.render("admin/jogos/novo");
});

router.get("/admin/jogos", (req, res) => {
    res.render("admin/jogos/index");
});

router.get("/admin/jogos/editar", (req, res) => {
    res.render("admin/jogos/editar");
});



router.get("/jogos", (req, res) => {
    res.render("/jogos/index");
});



// Rota para listagem de categorias
router.get("/admin/jogos", (req, res) => {
    Jogo.findAll().then(jogos => {
        console.log("Jogos encontrados:", jogos);
        res.render("admin/jogos/index", { jogos });
    }).catch(err => {
        console.error("Erro ao buscar categorias:", err);
        res.redirect("/");
    });
});

router.get("/admin/jogos/editar:id", (req, res) => {
    var id = req.params.id;

    Jogo.findByPk(id).then(jogo => {
        if(jogo != undefined){
            res.render("admin/jogos/editar",{jogo: jogo});
        }else{
            res.redirect("/admin/jogos");
        }
    }).catch(erro => {
        res.redirect("/admin/jogos");
    })
})


// Rota para salvar categoria
router.post("/jogos/save", (req, res) => {
    const nome = req.body.nome;
    const email = req.body.email;
    const senha = req.body.senha;
    
    console.log("Jogo recebido:", nome, email);

    if (nome != undefined && nome.trim() !== "", 
    email != undefined && email.trim() !== "", 
    senha != undefined && senha.trim() !== "") {
        Jogo.create({
            nome: nome,
            email: email,
            senha: senha,
        }).then(jogo => {
            console.log("Categoria salva:", jogo);
            res.redirect("/admin/jogos");
        }).catch(err => {
            console.error("Erro ao salvar categoria:", err);
            res.redirect("/admin/jogos/new");
        });
    } else {
        res.redirect("/admin/jogos/new");
    }
});


// Rota para deletar uma categoria
router.post("/jogos/delete", (req, res) => {
    const id = req.body.id;

    if (id != undefined && !isNaN(id)) {
        Jogo.destroy({
            where: { id: id }
        }).then(() => {
            console.log("Categoria deletada, ID:", id);
            res.redirect("/admin/jogos");
        }).catch(err => {
            console.error("Erro ao deletar categoria:", err);
            res.redirect("/admin/jogos");
        });
    } else {
        res.redirect("/admin/jogos");
    }
});



module.exports = router;
