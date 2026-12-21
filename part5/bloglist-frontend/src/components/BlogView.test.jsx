import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, test, expect, vi } from 'vitest'
import BlogView from './BlogView'

const blog = {
  id: '1',
  title: 'Component testing is done with react-testing-library',
  author: 'Thiago Falcone',
  url: 'https://fullstackopen.com/en/part5/testing_react_apps',
  likes: 7,
  user: { username: 'thiago', name: 'Thiago' }
}

const renderView = ({ updateBlog = () => {}, removeBlog = () => {}, username = 'thiago' } = {}) =>
  render(
    <MemoryRouter initialEntries={['/blogs/1']}>
      <Routes>
        <Route
          path="/blogs/:id"
          element={
            <BlogView
              blogs={[blog]}
              user={{ username }}
              updateBlog={updateBlog}
              removeBlog={removeBlog}
            />
          }
        />
      </Routes>
    </MemoryRouter>
  )

describe('<BlogView />', () => {
  test('shows title, author, url, likes and who added the blog', () => {
    renderView()

    expect(screen.getByText(/Component testing is done with react-testing-library/)).toBeVisible()
    expect(screen.getByText(blog.url)).toBeVisible()
    expect(screen.getByText(/7 likes/)).toBeVisible()
    expect(screen.getByText(/added by Thiago/)).toBeVisible()
  })

  test('calls the like handler twice when the like button is clicked twice', async () => {
    const user = userEvent.setup()
    const updateBlog = vi.fn()
    renderView({ updateBlog })

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(updateBlog).toHaveBeenCalledTimes(2)
  })

  test('shows the remove button only to the creator', () => {
    renderView({ username: 'outra' })

    expect(screen.queryByText('remove')).toBeNull()
  })
})
