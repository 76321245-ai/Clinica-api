<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Paciente extends Model
{
    protected $table = 'paciente';

    protected $primaryKey = 'idpaciente';

    public $incrementing = false;

    public $timestamps = false;

    protected $fillable = [
        'idpaciente',
        'nompaciente',
        'direccion',
        'telefono',
        'dni',
        'correo'
    ];

    public function citas()
    {
        return $this->hasMany(Cita::class, 'idpaciente', 'idpaciente');
    }
}