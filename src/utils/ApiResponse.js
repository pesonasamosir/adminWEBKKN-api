/**
 * Wrapper response sukses agar format konsisten di seluruh API.
 */
class ApiResponse {
  constructor(statusCode, data = null, message = "Berhasil") {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
  }
}

module.exports = ApiResponse;
