# Exercícios de HTTP e JSON

## Exercício 1

| Informação | Resultado |
|---|---|
| Método HTTP | GET |
| Status code | 200 OK |
| Content-Type | application/json; charset=utf-8 |

## Exercício 2

Código executado:

```js
JSON.stringify({ id: 1, nome: 'Ana' })
```

Resultado:

```json
{"id":1,"nome":"Ana"}
```

Convertendo de volta:

```js
JSON.parse('{"id":1,"nome":"Ana"}')
```

Resultado: um objeto JavaScript com `id: 1` e `nome: "Ana"`.

As aspas aparecem porque o `JSON.stringify` transforma o objeto em uma string no formato JSON. No JSON, os nomes das propriedades e os textos devem usar aspas duplas.

## Exercício 3

JSON corrigido:

```js
const s = '[{"id":1,"nome":"Ana"},{"id":2,"nome":"Beto"}]'
JSON.parse(s)
```

O problema era que os nomes das propriedades estavam sem aspas e os textos usavam aspas simples. O formato JSON exige aspas duplas.

## Exercício 4

| Cenário | Status mais provável | Justificativa |
|---|---|---|
| O usuário 99 não existe | 404 Not Found | O recurso solicitado não existe. |
| POST sem o campo obrigatório `nome` | 400 Bad Request | A requisição possui dados inválidos ou incompletos. |
| Token válido, mas sem permissão para `/admin` | 403 Forbidden | O usuário foi autenticado, mas não tem permissão. |
| O servidor caiu durante a requisição | 500 Internal Server Error | O servidor encontrou um erro interno inesperado. |

## Exercício 5

Resultado observado em 12/08/2026:

| Informação | Resultado |
|---|---|
| Método HTTP | GET |
| Status code | 401 Unauthorized |
| Quantidade de headers de resposta | 33 |
| Três headers | `content-type`, `content-length` e `cache-control` |
| Content-Type | application/json; charset=utf-8 |

O navegador consegue ler a resposta como texto JSON porque o servidor envia o header `Content-Type: application/json; charset=utf-8`. Ele informa que o corpo está no formato JSON e usa a codificação UTF-8.

Observação: atualmente o ReqRes exige uma chave de API. Por isso, o acesso sem uma chave válida retorna `401 Unauthorized`, em vez do resultado antigo da atividade.

O código copiado como `fetch` está no arquivo `fetch.js`.
