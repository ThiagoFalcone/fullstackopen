const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const bcrypt = require('bcrypt')
const mongoose = require('mongoose')
const supertest = require('supertest')
const helper = require('./test_helper')
const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')

const api = supertest(app)

const loginAs = async (username) => {
  const response = await api
    .post('/api/login')
    .send({ username, password: 'sekret' })
    .expect(200)

  return response.body.token
}

describe('when there are initially some blogs saved', () => {
  let token

  beforeEach(async () => {
    await Blog.deleteMany({})
    await User.deleteMany({})

    const passwordHash = await bcrypt.hash('sekret', 10)
    const root = await new User({ username: 'root', passwordHash }).save()
    await new User({ username: 'outro', passwordHash }).save()

    const blogs = await Blog.insertMany(
      helper.initialBlogs.map(blog => ({ ...blog, user: root._id }))
    )
    root.blogs = blogs.map(blog => blog._id)
    await root.save()

    token = await loginAs('root')
  })

  test('blogs are returned as json', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, helper.initialBlogs.length)
  })

  test('the unique identifier property of the blogs is named id', async () => {
    const response = await api.get('/api/blogs')

    response.body.forEach(blog => {
      assert.ok(blog.id)
      assert.strictEqual(blog._id, undefined)
    })
  })

  describe('addition of a new blog', () => {
    const newBlog = {
      title: 'Canonical string reduction',
      author: 'Edsger W. Dijkstra',
      url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
      likes: 12
    }

    test('succeeds with valid data and a valid token', async () => {
      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

      const titles = blogsAtEnd.map(blog => blog.title)
      assert.ok(titles.includes('Canonical string reduction'))
    })

    test('fails with status 401 if the token is not provided', async () => {
      await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(401)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })

    test('fails with status 401 if the token is invalid', async () => {
      await api
        .post('/api/blogs')
        .set('Authorization', 'Bearer token-invalido')
        .send(newBlog)
        .expect(401)
    })

    test('sets likes to 0 when the property is missing', async () => {
      const { likes, ...semLikes } = newBlog

      const response = await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send(semLikes)
        .expect(201)

      assert.strictEqual(response.body.likes, 0)
      assert.strictEqual(likes, 12)
    })

    test('fails with status 400 when title is missing', async () => {
      const { title, ...semTitulo } = newBlog

      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send(semTitulo)
        .expect(400)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
      assert.ok(title)
    })

    test('fails with status 400 when url is missing', async () => {
      const { url, ...semUrl } = newBlog

      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send(semUrl)
        .expect(400)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
      assert.ok(url)
    })
  })

  describe('deletion of a blog', () => {
    test('succeeds with status 204 when done by the creator', async () => {
      const blogsAtStart = await helper.blogsInDb()
      const blogToDelete = blogsAtStart[0]

      await api
        .delete(`/api/blogs/${blogToDelete.id}`)
        .set('Authorization', `Bearer ${token}`)
        .expect(204)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length - 1)

      const titles = blogsAtEnd.map(blog => blog.title)
      assert.ok(!titles.includes(blogToDelete.title))
    })

    test('fails with status 403 when done by another user', async () => {
      const blogsAtStart = await helper.blogsInDb()
      const outroToken = await loginAs('outro')

      await api
        .delete(`/api/blogs/${blogsAtStart[0].id}`)
        .set('Authorization', `Bearer ${outroToken}`)
        .expect(403)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
    })

    test('fails with status 401 without a token', async () => {
      const blogsAtStart = await helper.blogsInDb()

      await api.delete(`/api/blogs/${blogsAtStart[0].id}`).expect(401)
    })

    test('fails with status 400 if id is malformatted', async () => {
      await api
        .delete('/api/blogs/123')
        .set('Authorization', `Bearer ${token}`)
        .expect(400)
    })
  })

  describe('update of a blog', () => {
    test('succeeds in changing the likes', async () => {
      const blogsAtStart = await helper.blogsInDb()
      const blogToUpdate = blogsAtStart[0]

      const response = await api
        .put(`/api/blogs/${blogToUpdate.id}`)
        .send({ ...blogToUpdate, likes: blogToUpdate.likes + 1 })
        .expect(200)

      assert.strictEqual(response.body.likes, blogToUpdate.likes + 1)

      const blogsAtEnd = await helper.blogsInDb()
      const updated = blogsAtEnd.find(blog => blog.id === blogToUpdate.id)
      assert.strictEqual(updated.likes, blogToUpdate.likes + 1)
    })

    test('fails with status 404 if the blog does not exist', async () => {
      const id = new mongoose.Types.ObjectId().toString()

      await api
        .put(`/api/blogs/${id}`)
        .send({ title: 'x', url: 'http://x.com', likes: 1 })
        .expect(404)
    })
  })
})

after(async () => {
  await mongoose.connection.close()
})
