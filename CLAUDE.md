# Regras desta barbearia (Chromos)

- Falar em português do Brasil, com palavras simples. Quem pede não é técnico.
- Este projeto é filho do aplicativo mãe, cuidado em outra conversa. **Nunca editar `app/` nem `index.html`**: eles são trocados a cada atualização da mãe.
- Mudanças da Chromos ficam só em `barbearia/` (`barbearia.js`, `ajustes.css`, `ajustes.js` e imagens dela).
- Se o pedido servir para todas as barbearias, avisar que é assunto da conversa mãe e perguntar antes de fazer só aqui.
- Antes de mexer: `git pull origin main`. Nada vai direto para `main`: ver "Como toda mudança acontece".
- Ao mudar `barbearia/`, conferir se a versão nova chega ao navegador: o número `?v=` do `index.html` muda só com a mãe, então avisar a pessoa para recarregar a página.
- Cliente separado de todos os outros: não usar logo, foto, texto ou dado de outro cliente.
- Só dados de exemplo e CPF fictício, com o aviso "Protótipo: não digite seu CPF real". Não inventar preço, endereço, telefone ou resultado como verdade.
- Sem botões em pílula, sem emoji no lugar de ícone, com movimento suave que respeita "reduzir movimento". Tema claro e escuro sempre funcionando.
- Aplicar a skill `seguranca-de-aplicativos` em acesso, painel ou dado pessoal.
- Conferir imagens em 340, 390 e 1440 de largura e dizer o que foi testado e o que não foi.

## Como toda mudança acontece

1. **Issue primeiro.** Uma por tarefa, com título começando por `Correção:`, `Melhoria:` ou `Nova função:` e a lista "Pronto quando".
2. **Ramo próprio**, a partir da `main` atualizada.
3. **Fluxo de trabalho:** fazer a mudança, rodar o app, olhar a tela de verdade, testar o que foi afetado, corrigir e olhar de novo.
4. **Testes:** `npm ci`, `npm test` (regras e ligações) e `npm run telas` (navegador). Função nova ou correção leva teste junto.
5. **PR que cita a Issue** (`Fecha #número`), dizendo o que muda, o que foi testado e o que não foi.
6. **Só juntar com os testes verdes.** Juntar na `main` publica o site sozinho; depois, conferir a página no ar.

O repositório é público: Issue, PR, código e imagem nunca levam senha, e-mail, telefone, CPF, endereço de painel nem dado de outro cliente.

## Movimento e carregamento

- Movimento tem motivo: mostrar de onde veio, confirmar um toque ou comemorar algo raro. O que se usa toda hora é rápido (até 300 ms).
- Quem entra pode aparecer mais; quem sai é discreto. Animar `transform` e `opacity`, não largura nem altura.
- Toda foto passa por `im()`: carrega sob demanda, com esqueleto só na primeira vez.
- Esqueleto só onde existe espera de verdade. Nunca inventar espera.
- "Reduzir movimento" ligado: tudo instantâneo.

## Erros

`ERROS` guarda os últimos erros só no aparelho. Não gravar ali o que a pessoa digitou. Serviço externo (OpenTelemetry, Sentry) só no sistema real, com aprovação e sem dado pessoal.
