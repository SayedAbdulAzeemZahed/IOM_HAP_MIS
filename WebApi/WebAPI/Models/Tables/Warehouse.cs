using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace WebAPI.Models.Tables
{
    public class Warehouse
    {

        public int id { get; set; }
        public string Region { get; set; }
   
        public string Province { get; set; }
        [Required]
        public string WarehouseName { get; set; }
        public bool Isactive { get; set; }

    }
}
