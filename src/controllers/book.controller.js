const Book = require("../models/Book");

/**
 * CREATE BOOK
 * POST /books
 */
exports.createBook = async (req, res) => {
  try {
    const { name, description, author, publishDate } = req.body;

    // Basic validation
    if (!name || !description || !author) {
      return res.status(400).json({
        message: "Missing required fields: name, description, author"
      });
    }

    const book = await Book.create({
      name,
      description,
      author,
      publishDate
    });

    return res.status(201).json(book);
  }catch (error) {
  console.error("CREATE BOOK ERROR:", error);
  return res.status(500).json({
    message: "Server error",
    error: error.message
  });
 
  // catch (error) {
  //   return res.status(500).json({ message: "Server error" });
  }
};

/**
 * EXPLORE BOOKS
 * GET /books
 * Supports:
 * - search (name + description)
 * - author filter
 * - publish date range
 * - pagination
 * - sorting
 */
exports.getBooks = async (req, res) => {
  try {
    const {
      search,
      author,
      from,
      to,
      page = 1,
      limit = 10,
      sortBy = "name",
      order = "asc"
    } = req.query;

    const query = {};

    // Text search (name + description)
    if (search) {
      query.$text = { $search: search };
    }

    // Author filter (case-insensitive exact match)
    if (author) {
      query.author = new RegExp(`^${author}$`, "i");
    }

    // Publish date range filter
    if (from || to) {
      query.publishDate = {};
      if (from) query.publishDate.$gte = new Date(from);
      if (to) query.publishDate.$lte = new Date(to);
    }

    // Pagination
    const pageNumber = Math.max(parseInt(page), 1);
    const pageLimit = Math.min(parseInt(limit), 50);
    const skip = (pageNumber - 1) * pageLimit;

    // Sorting
    const sortOrder = order === "desc" ? -1 : 1;

    const books = await Book.find(query)
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(pageLimit);

    return res.json(books);
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

