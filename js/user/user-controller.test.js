const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

test('verifies an user that is not in the users list', () => {
    let user = new User(1234, "Santiago", "santiago@generation.org");
    userController.getUsers(user);
    expect(userController.users).not.toContain(user);
});  

test('verifies an user that is not in the users list', () => {
    let user = new User(1234, "Santiago", "santiago@generation.org");
    userController.getUsers(user);
    userController.remove(user);
    expect(userController.users).not.toContain(user);
});

test('test1 for findByEmail', () => {
  let user = new User(1234, "Santiago", "santiago@generation.org");
  userController.findByEmail(user);
  expect(userController.users).not.toContain(user);
});

test('test2 for findByEmail', () => {
  let user = new User(1234, "Santiago", "santiago@generation.org");
  userController.findByEmail(user);
  userController.remove(user);
  expect(userController.users).not.toContain(user);
});

test('test for findByEmail', () => {
  let user = new User(1234, "Santiago", "santiago@generation.org");
  userController.findById(user);
  expect(userController.users).not.toContain(user);
});

test('test2 for findByEmail', () => {
  let user = new User(1234, "Santiago", "santiago@generation.org");
  userController.findById(user);
  userController.remove(user);
  expect(userController.users).not.toContain(user);
});
