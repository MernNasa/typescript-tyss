Type Intersection in TypeScript


1.Intersection with Type Alias
2.Intersection with Interface
3.Intersection with Same Property
4.Intersection with Functions

Special Cases in TypeScript Intersection Types
Same Property with Different Types

type A = string & number; --> never
type A = string & String;---> string
type A = boolean & number;--->never



| Case                      | Result               |
| ------------------------- | -------------------- |
| `string & number`         | `never`              |
| Required + Optional       | Required             |
| `unknown & T`             | `T`                  |
| `any & T`                 | `any`                |
| `never & T`               | `never`              |
| `(A | B) & C`             | `(A & C) | (B & C)`  |
|Diffe types with same properties   | `never`              |







In TypeScript, Intersection Type is used to combine multiple types into one single type.

It uses the & operator.

👉 The resulting type will contain all properties from all combined types.



Why We Use Intersection

We use intersection when we want:

1.Reusability
2.Combine multiple types
3.Create large complex types from small types
4.Avoid repeating properties