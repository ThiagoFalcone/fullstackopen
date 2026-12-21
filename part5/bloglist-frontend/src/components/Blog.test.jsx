import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect, vi } from 'vitest'
import Blog from './Blog'

const blog = {
  id: '1',
  title: 'Component testing is done with react-testing-library',
  author: 'Thiago Falcone',
  url: 'https://fullstackopen.com/en/part5/testing_react_apps',
  likes: 7,
  user: { username: 'thiago', name: 'Thiago' }
}

describe('<Blog />', () => {
  test('renders title and author, but not url or likes by default', () => {
    render(<Blog blog={blog} updateBlog={() => {}} removeBlog={() => {}} />)

    expect(screen.getByText(/Component testing is done with react-testing-library/)).toBeVisible()
    expect(screen.getByText(/Thiago Falcone/)).toBeVisible()
    expect(screen.queryByText(blog.url)).toBeNull()
    expect(screen.queryByText(/likes 7/)).toBeNull()
  })

  test('shows url and likes after clicking the view button', async () => {
    const user = userEvent.setup()
    render(<Blog blog={blog} updateBlog={() => {}} removeBlog={() => {}} />)

    await user.click(screen.getByText('view'))

    expect(screen.getByText(blog.url)).toBeVisible()
    expect(screen.getByText(/likes 7/)).toBeVisible()
  })

  test('calls the like handler twice when the like button is clicked twice', async () => {
    const user = userEvent.setup()
    const updateBlog = vi.fn()
    render(<Blog blog={blog} updateBlog={updateBlog} removeBlog={() => {}} />)

    await user.click(screen.getByText('view'))
    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(updateBlog).toHaveBeenCalledTimes(2)
  })
})
