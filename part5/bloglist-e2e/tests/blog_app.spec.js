import { test, expect, describe, beforeEach } from '@playwright/test'
import { loginWith, createBlog } from './helper'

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

      await expect(page.getByText('Testing with Playwright Thiago Falcone')).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, {
        title: 'Likes testing',
        author: 'Thiago Falcone',
        url: 'https://playwright.dev'
      })

      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByText('likes 0')).toBeVisible()
      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
    })

    test('the user who created a blog can delete it', async ({ page }) => {
      await createBlog(page, {
        title: 'Blog to delete',
        author: 'Thiago Falcone',
        url: 'https://playwright.dev'
      })

      page.once('dialog', dialog => dialog.accept())

      await page.getByRole('button', { name: 'view' }).click()
      await page.getByRole('button', { name: 'remove' }).click()

      await expect(page.getByText('Blog to delete Thiago Falcone')).not.toBeVisible()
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

      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByText('https://playwright.dev')).toBeVisible()
      await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })
  })
})
