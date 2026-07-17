<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tratamiento extends Model
{
    protected $table = 'tratamiento';

    protected $primaryKey = 'idtratamiento';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = [
        'idtratamiento',
        'idcita',
        'descripcion',
        'costo',
        'observaciones'
    ];

    public function cita()
    {
        return $this->belongsTo(Cita::class, 'idcita', 'idcita');
    }

    public function pagos()
    {
        return $this->hasMany(Pago::class, 'idtratamiento', 'idtratamiento');
    }
}