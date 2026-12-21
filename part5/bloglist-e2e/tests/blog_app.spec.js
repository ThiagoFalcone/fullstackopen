import { test, expect, describe, beforeEach } from '@playwright/test'
import { loginWith, createBlog, openBlog } from './helper'

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: { name: 'Thiago Falcone', username: 'thiago', password: 'sekret' }
    })

    await page.goto('/')
  })

  test('Login form is shown by default', async ({ page }) => {
    await expect(page.getByText('log in to application')).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'thiago', 'sekret')

      await expect(page.getByText('Thiago Falcone logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'thiago', 'senha-errada')

      const errorDiv = page.locator('.error')
      await expect(errorDiv).toContainText('wrong username or password')
      await expect(errorDiv).toHaveCSS('border-style', 'solid')
      await expect(errorDiv).toHaveCSS('color', 'rgb(255, 0, 0)')
      await expect(page.getByText('Thiago Falcone logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'thiago', 'sekret')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, {
        title: 'Testing with Playwright',
        author: 'Thiago Falcone',
        url: 'https://playwright.dev'
      })

      await expect(page.getByRole('link', { name: 'Testing with Playwright Thiago Falcone' })).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, {
        title: 'Likes testing',
        author: 'Thiago Falcone',
        url: 'https://playwright.dev'
      })

      await openBlog(page, 'Likes testing', 'Thiago Falcone')
      await expect(page.getByText('0 likes')).toBeVisible()
      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('1 likes')).toBeVisible()
    })

    test('the user who created a blog can delete it', async ({ page }) => {
      await createBlog(page, {
        title: 'Blog to delete',
        author: 'Thiago Falcone',
        url: 'https://playwright.dev'
      })

      page.once('dialog', dialog => dialog.accept())

      await openBlog(page, 'Blog to delete', 'Thiago Falcone')
      await page.getByRole('button', { name: 'remove' }).click()

      await expect(page).toHaveURL('/')
      await expect(page.getByRole('link', { name: 'Blog to delete Thiago Falcone' })).not.toBeVisible()
    })

    test('only the creator sees the remove button', async ({ page, request }) => {
      await createBlog(page, {
        title: 'Blog of the first user',
        author: 'Thiago Falcone',
        url: 'https://playwright.dev'
      })

      await page.getByRole('button', { name: 'logout' }).click()

      await request.post('/api/users', {
        data: { name: 'Outra Pessoa', username: 'outra', password: 'sekret' }
      })
      await loginWith(page, 'outra', 'sekret')

      await openBlog(page, 'Blog of the first user', 'Thiago Falcone')
      await expect(page.getByText('https://playwright.dev')).toBeVisible()
      await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })

    test('blogs are ordered by likes, most liked first', async ({ page }) => {
      const blogs = ['Primeiro', 'Segundo', 'Terceiro']

      for (const title of blogs) {
        await createBlog(page, { title, author: 'Autor', url: 'https://playwright.dev' })
      }

      const curtir = async (title, vezes) => {
        await openBlog(page, title, 'Autor')

        for (let i = 1; i <= vezes; i++) {
          await page.getByRole('button', { name: 'like' }).click()
          await expect(page.getByText(`${i} likes`)).toBeVisible()
        }

        await page.getByRole('link', { name: 'blogs' }).click()
      }

      await curtir('Segundo', 1)
      await curtir('Terceiro', 3)

      const items = page.locator('.blog')
      await expect(items.nth(0)).toContainText('Terceiro')
      await expect(items.nth(1)).toContainText('Segundo')
      await expect(items.nth(2)).toContainText('Primeiro')
    })
  })
})
