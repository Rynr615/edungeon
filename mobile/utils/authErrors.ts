// mobile/utils/authErrors.ts
const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "Email atau kata sandi salah. Silakan periksa kembali.",
  "auth/wrong-password": "Kata sandi yang Anda masukkan salah. Silakan coba lagi.",
  "auth/user-not-found": "Akun dengan email tersebut tidak ditemukan.",
  "auth/invalid-email": "Format alamat email tidak valid.",
  "auth/user-disabled": "Akun ini telah dinonaktifkan. Hubungi administrator.",
  "auth/too-many-requests":
    "Terlalu banyak percobaan login yang gagal. Silakan tunggu beberapa saat lalu coba lagi.",
  "auth/network-request-failed":
    "Gagal terhubung ke server. Periksa koneksi internet Anda lalu coba lagi.",
  "auth/email-already-in-use":
    "Alamat email ini sudah terdaftar. Silakan login atau gunakan email lain.",
  "auth/weak-password": "Kata sandi terlalu lemah. Gunakan minimal 6 karakter.",
  "auth/operation-not-allowed": "Metode login ini belum diaktifkan pada server.",
  "auth/quota-exceeded": "Kuota layanan autentikasi sedang penuh. Silakan coba lagi nanti.",
};

/**
 * Mengubah error teknis Firebase Auth menjadi pesan yang mudah dipahami pengguna.
 */
export function getAuthErrorMessage(
  error: unknown,
  fallback = "Terjadi kesalahan saat memproses autentikasi. Silakan coba lagi."
): string {
  if (error && typeof error === "object" && "code" in error) {
    const code = String((error as { code?: unknown }).code ?? "");
    if (code && AUTH_ERROR_MESSAGES[code]) {
      return AUTH_ERROR_MESSAGES[code];
    }
  }
  return fallback;
}
