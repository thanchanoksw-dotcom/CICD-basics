const sum = require('../app')

test('adds two numbers correctly', () => {
  expect(sum(1, 2)).toBe(3)
})
test('adds two numbers correctly', () => {
  expect(sum(3, 2)).toBe(5)
})

