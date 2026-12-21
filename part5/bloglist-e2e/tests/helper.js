const loginWith = async (page, username, password) => {
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async (page, { title, author, url }) => {
  await page.getByRole('link', { name: 'new blog' }).click()
  await page.getByPlaceholder('title of the blog').fill(title)
  await page.getByPlaceholder('author of the blog').fill(author)
  await page.getByPlaceholder('url of the blog').fill(url)
  await page.getByRole('button', { name: 'create' }).click()
  await page.getByRole('link', { name: `${title} ${author}` }).waitFor()
}

const openBlog = async (page, title, author) => {
  await page.getByRole('link', { name: `${title} ${author}` }).click()
  await page.getByRole('heading', { name: `${title} ${author}` }).waitFor()
}

export { loginWith, createBlog, openBlog }
