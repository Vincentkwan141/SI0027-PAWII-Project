// Mock Data untuk Coffee Journal
const coffeeData = [
  { id: 1, name: 'Espresso', origin: 'Ethiopia', roastLevel: 'Dark', price: 25000, rating: 4.8 },
  { id: 2, name: 'Americano', origin: 'Colombia', roastLevel: 'Medium', price: 28000, rating: 4.5 },
  { id: 3, name: 'Latte', origin: 'Brazil', roastLevel: 'Light', price: 32000, rating: 4.7 },
  { id: 4, name: 'Cappuccino', origin: 'Ethiopia', roastLevel: 'Medium', price: 30000, rating: 4.6 },
  { id: 5, name: 'Cold Brew', origin: 'Indonesia', roastLevel: 'Dark', price: 35000, rating: 4.9 },
  { id: 6, name: 'Macchiato', origin: 'Colombia', roastLevel: 'Dark', price: 27000, rating: 4.3 }
];

const getCoffees = (req, res, next) => {
  try {
    let result = [...coffeeData];

    // 1. FILTERING (Query Parameter: origin & roastLevel)
    const { origin, roastLevel, search } = req.query;
    if (origin) {
      result = result.filter(c => c.origin.toLowerCase() === origin.toLowerCase());
    }
    if (roastLevel) {
      result = result.filter(c => c.roastLevel.toLowerCase() === roastLevel.toLowerCase());
    }
    if (search) {
      result = result.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
    }

    // 2. SORTING (Query Parameter: sortBy & order)
    const { sortBy = 'id', order = 'asc' } = req.query;
    result.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];

      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return order === 'asc' ? -1 : 1;
      if (valA > valB) return order === 'asc' ? 1 : -1;
      return 0;
    });

    // 3. PAGINATION (Query Parameter: page & limit)
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const MAX_LIMIT = 50;
    const limit = Math.min(MAX_LIMIT, Math.max(1, parseInt(req.query.limit) || 10));

    const totalItems = result.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    result = result.slice(startIndex, endIndex);

    // 4. PROJECTION (Query Parameter: fields=name,price,origin)
    const { fields } = req.query;
    if (fields) {
      const fieldList = fields.split(',').map(f => f.trim());
      result = result.map(item => {
        const projectedItem = {};
        fieldList.forEach(field => {
          if (item[field] !== undefined) {
            projectedItem[field] = item[field];
          }
        });
        return projectedItem;
      });
    }

    res.json({
      status: 'success',
      pagination: {
        totalItems,
        totalPages,
        currentPage: page,
        limit
      },
      data: result
    });
  } catch (err) {
    next(err); // Meneruskan ke Error Handler Terpusat
  }
};

module.exports = { getCoffees };