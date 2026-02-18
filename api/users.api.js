class UsersApi {
  constructor(apiContext) {
    this.apiContext = apiContext;
  }

  async createUser(payload) {
    return this.apiContext.post('/api/createAccount', {
      form: payload
    });
  }

  async deleteUser(payload) {
    return this.apiContext.delete('/api/deleteAccount', {
      form: payload
    });
  }
}

module.exports = { UsersApi };
