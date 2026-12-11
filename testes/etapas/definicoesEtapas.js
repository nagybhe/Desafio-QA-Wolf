const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { getSortedArticles } = require('../../index');

let isSorted;
let articles;

When('eu solicito os 100 artigos mais recentes', async function () {
  const result = await getSortedArticles();
  isSorted = result.isSorted;
  articles = result.articles;
});

Then('os artigos devem estar ordenados do mais novo para o mais antigo', async function () {
  expect(isSorted).toBe(true);
});
