export default {
  name: 'service',
  type: 'document',
  title: 'Service',
  fields: [
    { name: 'name', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'name' } },
    { name: 'priceFrom', type: 'number' },
    { name: 'duration', type: 'string' },
    { name: 'description', type: 'text' },
  ]
}
