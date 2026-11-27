
using System;
using System.ComponentModel.DataAnnotations;

namespace FindIt.Models
{
    public class RegisterViewModel
    {
        [Required]
        [StringLength(100, MinimumLength = 2)]
        public string FullName { get; set; }

        [Required]
        [EmailAddress]
        [StringLength(200)]
        public string Email { get; set; }

        [Required]
        [RegularExpression("^(?=.*[A-Za-z])(?=.*\\d).{8,}$",
            ErrorMessage = "Password must be 8+ characters and include a letter and number.")]
        [DataType(DataType.Password)]
        public string Password { get; set; }

        [Required]
        [Compare("Password")]
        [DataType(DataType.Password)]
        public string ConfirmPassword { get; set; }

        [Phone]
        [StringLength(20)]
        public string Phone { get; set; }
    }
}
