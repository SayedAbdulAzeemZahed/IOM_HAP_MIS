using AutoMapper;
using AutoMapper.Configuration;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using WebAPI.Dtos;
using WebAPI.Models;
using WebAPI.Models.Tables;

namespace WebAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WarehouseController: ControllerBase
    {
        private readonly Models.DbContext db = null;
        private readonly IMapper _mapper;
        public WarehouseController(Models.DbContext context, IMapper mapper)
        {
            db = context;
            _mapper = mapper;
        }

        [HttpPost("addwarehouse")]
        public async Task<IActionResult> Warehouse([FromBody] Warehouse model)
        {

            try
            {
               await db.Warehouse.AddAsync(model);
                db.SaveChanges();
                return Ok(model);
            }
            
            catch (Exception e)
            {
                return BadRequest("Could not get ");
            }
        }

        [HttpGet("allwarehouse")]
        public async Task<IActionResult> Getallwarehouse(int id)
        {
            var query = db.Warehouse.ToList();
            //if (!string.IsNullOrWhiteSpace(id))
            //{
            //    query = query.Where(l => l.LookupCode == lookupCode).ToList();
            //}
            var _warehouse = query.OrderByDescending(l => l.id).ToList();
            return Ok(_warehouse);
        }




        [HttpDelete("deletewarehouse/{id}")]
        public async Task<IActionResult> DeleteWarehouse(int id)
        {
            var Warehouse = await db.Warehouse.FindAsync(id);
            if (id == null)
            {
                return NotFound();
            }
            Warehouse.Isactive = false;
            db.SaveChanges();
            return Ok();
        }



    }
}
