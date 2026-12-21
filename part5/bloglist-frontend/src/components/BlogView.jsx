import { useParams } from 'react-router-dom'
import PropTypes from 'prop-types'

const BlogView = ({ blogs, user, updateBlog, removeBlog }) => {
  const { id } = useParams()
  const blog = blogs.find(b => b.id === id)

  if (!blog) {
    return null
  }

  const canRemove = blog.user?.username === user.username

  return (
    <div className="blog-view">
      <h2>{blog.title} {blog.author}</h2>
      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <div>
        {blog.likes} likes{' '}
        <button onClick={() => updateBlog(blog)}>like</button>
      </div>
      <div>added by {blog.user?.name}</div>
      {canRemove && <button onClick={() => removeBlog(blog)}>remove</button>}
    </div>
  )
}

BlogView.propTypes = {
  blogs: PropTypes.array.isRequired,
  user: PropTypes.shape({
    username: PropTypes.string.isRequired
  }).isRequired,
  updateBlog: PropTypes.func.isRequired,
  removeBlog: PropTypes.func.isRequired
}

export default BlogView
