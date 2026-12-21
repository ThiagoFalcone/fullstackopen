import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, test, expect } from 'vitest'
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
  test('renders title and author as a link to the blog, without url or likes', () => {
    render(
      <MemoryRouter>
        <Blog blog={blog} />
      </MemoryRouter>
    )

    const link = screen.getByRole('link', {
      name: 'Component testing is done with react-testing-library Thiago Falcone'
    })

    expect(link).toBeVisible()
    expect(link).toHaveAttribute('href', '/blogs/1')
    expect(screen.queryByText(blog.url)).toBeNull()
    expect(screen.queryByText(/likes/)).toBeNull()
  })
})
