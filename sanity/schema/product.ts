export default {
  name: 'product',
  type: 'document',
  title: 'Product',
  fields: [
    { name: 'name', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'name' } },
    { name: 'price', type: 'number', description: 'KES' },
    { name: 'category', type: 'string', options: { list: ['haircare','makeup','bundles','tools'] } },
    { name: 'image', type: 'image' },
    { name: 'description', type: 'text' },
    { name: 'inStock', type: 'boolean', initialValue: true },
  ]
}
