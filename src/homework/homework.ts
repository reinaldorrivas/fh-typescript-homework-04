interface Auto {
  encender: boolean;
  velocidadMaxima: number;
  acelerar(): void;
}

interface DCVillain {
  reir?: boolean;
  comer?: boolean;
  llorar?: boolean;
}

type CiudadGoticaFn = (ciudadanos: string[]) => number;

interface Ciudadano {
  nombre: string;
  edad: number;
  sexo: string;
  estadoCivil: string;
  imprimirBio(): void;
}

export const homework = (): void => {
  const conducirBatimovil = (auto: Auto): void => {
    auto.encender = true;
    auto.velocidadMaxima = 100;
    auto.acelerar();
  };

  const batimovil: Auto = {
    encender: false,
    velocidadMaxima: 0,
    acelerar() {
      console.log("... go go go!");
    },
  };

  console.log("Batimovil:", batimovil);

  conducirBatimovil(batimovil);

  console.log("Batimovil modified:", batimovil);

  const guason: DCVillain = {
    reir: true,
    comer: true,
    llorar: false,
  };

  const reir = (character: DCVillain): void => {
    if (character.reir) {
      console.log("JAJAJAJA");
    }
  };

  console.log("Guason:", guason);

  reir(guason);

  const ciudadGotica: CiudadGoticaFn = (ciudadanos: string[]): number => {
    return ciudadanos.length;
  };
  console.log("Ciudad Gótica:", ciudadGotica(["Pablo", "Pedro", "Pepito"]));

  class Persona implements Ciudadano {
    public nombre: string;
    public edad: number;
    public sexo: string;
    public estadoCivil: string;

    constructor(
      nombre: string,
      edad: number,
      sexo: string,
      estadoCivil: string,
    ) {
      this.nombre = nombre;
      this.edad = edad;
      this.sexo = sexo;
      this.estadoCivil = estadoCivil;
    }

    public imprimirBio(): void {
      console.log(
        `Nombre: ${this.nombre} - Edad: ${this.edad} - Sexo: ${this.sexo} - Estado Civil: ${this.estadoCivil}`,
      );
    }
  }

  const reinaldo = new Persona("Reinaldo Rivas", 36, "Masculino", "Soltero");

  console.log("Reinaldo:", reinaldo);
};
