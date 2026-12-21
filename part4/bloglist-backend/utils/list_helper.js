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

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const contagem = new Map()
  blogs.forEach(blog => {
    contagem.set(blog.author, (contagem.get(blog.author) || 0) + 1)
  })

  const [author, quantidade] = [...contagem.entries()].reduce(
    (maior, atual) => atual[1] > maior[1] ? atual : maior
  )

  return { author, blogs: quantidade }
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const contagem = new Map()
  blogs.forEach(blog => {
    contagem.set(blog.author, (contagem.get(blog.author) || 0) + blog.likes)
  })

  const [author, likes] = [...contagem.entries()].reduce(
    (maior, atual) => atual[1] > maior[1] ? atual : maior
  )

  return { author, likes }
}

module.exports = { dummy, totalLikes, favoriteBlog, mostBlogs, mostLikes }
