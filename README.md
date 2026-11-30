# Pet Shop Manager

A CRUD website for a pet shop, made with Node.js, Express and SQLite.

## How to run
1. npm install
2. npm start
3. Open http://localhost:3000

## Features
- Create, read, update and delete pets
- Data is saved in an SQLite database (pets.db)
- Validation: name and species required, age 0 or more, price more than 0

## Testing
| No. | CRUD | Test | Expected result | Actual result | Pass / Fail |
| --- | --- | --- | --- | --- | --- |
| 1 | Read | Open http://localhost:3000 | Bella and Milo show in the table | They Show | Pass |
| 2 | Create | Add: Nibbles, Rabbit, 1, 40 | "Pet added", Nibbles in table | It added | Pass |
| 3 | Create | Add a pet with price -5 | Error message, nothing added | error message | Pass |
| 4 | Read | Stop and restart server, refresh | Nibbles still there | Still there | Pass |
| 5 | Update | Edit Nibbles: age 2, untick Available | "Pet updated", shows 2 and Sold | Updated | Pass |
| 6 | Update | Click Edit, then Cancel | Form clears, button says "Add pet" | Correct | Pass |
| 7 | Delete | Delete Nibbles, then OK | "Pet deleted", Nibbles gone | Gone | Pass |
| 8 | Delete | Delete, then Cancel | Nothing deleted | Nothing Deleted | Pass |
| 9 | Read one | Open http://localhost:3000/api/pets/99 | {"error":"Pet not found"} | Correct | Pass |

## Author
Joel Powell
