import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect, vi } from 'vitest'
import BlogForm from './BlogForm'

describe('<BlogForm />', () => {
  test('calls createBlog with the right details when a new blog is created', async () => {
    const user = userEvent.setup()
    const createBlog = vi.fn()

    render(<BlogForm createBlog={createBlog} />)

    await user.type(screen.getByPlaceholderText('title of the blog'), 'Testing forms')
    await user.type(screen.getByPlaceholderText('author of the blog'), 'Thiago Falcone')
    await user.type(screen.getByPlaceholderText('url of the blog'), 'https://example.com/forms')
    await user.click(screen.getByText('create'))

    expect(createBlog).toHaveBeenCalledTimes(1)
    expect(createBlog).toHaveBeenCalledWith({
      title: 'Testing forms',
      author: 'Thiago Falcone',
      url: 'https://example.com/forms'
    })
  })
})
