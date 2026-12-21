const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((soma, blog) => soma + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const favorito = blogs.reduce((maior, blog) => blog.likes > maior.likes ? blog : maior)

  return {
    title: favorito.title,
    author: favorito.author,
    likes: favorito.likes
  }
}

module.exports = { dummy, totalLikes, favoriteBlog }
