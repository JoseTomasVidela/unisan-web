export type Branch={
  city:string;
  kind:"Casa Matriz"|"Sucursal";
  address?:string;
};

export const branches:Branch[]=[
  {city:"Santiago",kind:"Casa Matriz",address:"Las Esteras Norte 2351, Quilicura"},
  {city:"Calama",kind:"Sucursal"},
  {city:"Copiapó",kind:"Sucursal"},
  {city:"Illapel",kind:"Sucursal"},
  {city:"Rancagua",kind:"Sucursal"},
];
