/**
 * Entidad de dominio Paciente.
 * Esta clase representa el núcleo del modelo de negocio y es independiente de cualquier framework.
 */
export class Paciente {
  constructor(
    public readonly id: string,
    public readonly nombre: string,
    public readonly rut: string,
    public readonly edad: number,
    public readonly historialClinico: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  /**
   * Ejemplo de regla de negocio: Validación básica de RUT (formato).
   * En un sistema real, aquí iría el algoritmo completo de validación de dígito verificador.
   */
  public static validarRut(rut: string): boolean {
    const regex = /^[0-9]+-[0-9kK]{1}$/;
    return regex.test(rut);
  }

  /**
   * Valida si el paciente es mayor de edad.
   */
  public get esMayorDeEdad(): boolean {
    return this.edad >= 18;
  }
}
