//En este componente van los iconos de los productos, se pueden agregar más iconos a medida que se necesiten, solo hay que importarlos de lucide-react y agregarlos al objeto iconMap con su respectivo nombre. Luego, en los componentes donde se necesiten los iconos, se puede usar el componente IconManager pasando el nombre del icono como prop.
import {Target,  
        Cctv,
        Car,
        Shield,
        Crosshair,
        Siren,
        Timer,
        ShieldAlert,
        AlertTriangle,
        Box
} from 'lucide-react';

export default function IconManager({ name, className }) {
    const iconMap = {
        "Target": Target,
        "CCTV": Cctv,
        "Car": Car,
        "Shield": Shield,
        "Crosshair": Crosshair,
        "Siren": Siren,
        "Timer": Timer,
        "ShieldAlert": ShieldAlert,
        "AlertTriangle": AlertTriangle,
        "Box": Box
        
    }
    const SelectedIcon = iconMap[name] || null;

    return <SelectedIcon className={className} />;
}